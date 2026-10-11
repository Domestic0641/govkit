import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

// Fixed native ACL operation; paths travel through env, never script interpolation.
// Administrators/SYSTEM retain OS-level access; this is not same-user tamper protection.
export function windowsStore(path, { initialize = false } = {}) {
  const script = `$ErrorActionPreference='Stop'
$p=$env:OSGK_RUNTIME_ACL_PATH
$id=[System.Security.Principal.WindowsIdentity]::GetCurrent().User
$item=Get-Item -LiteralPath $p -Force
if (($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint) -ne 0) { throw 'reparse store refused' }
if ((Get-Acl -LiteralPath $p).GetOwner([System.Security.Principal.SecurityIdentifier]).Value -ne $id.Value) { throw 'store owner mismatch' }
if ($env:OSGK_RUNTIME_ACL_INITIALIZE -eq '1') {
  $acl=New-Object System.Security.AccessControl.DirectorySecurity
  $acl.SetOwner($id)
  $acl.SetAccessRuleProtection($true,$false)
  foreach ($sid in @($id.Value,'S-1-5-18','S-1-5-32-544')) {
    $rule=New-Object System.Security.AccessControl.FileSystemAccessRule([System.Security.Principal.SecurityIdentifier]::new($sid),'FullControl','ContainerInherit,ObjectInherit','None','Allow')
    $acl.AddAccessRule($rule)
  }
  Set-Acl -LiteralPath $p -AclObject $acl
}
$acl=Get-Acl -LiteralPath $p
if ($acl.GetOwner([System.Security.Principal.SecurityIdentifier]).Value -ne $id.Value) { throw 'store owner mismatch' }
foreach ($rule in $acl.GetAccessRules($true,$true,[System.Security.Principal.SecurityIdentifier])) {
  if ($rule.AccessControlType -eq 'Allow' -and $rule.IdentityReference.Value -notin @($id.Value,'S-1-5-18','S-1-5-32-544')) { throw 'store permits another principal' }
}
Write-Output 'private-store-qualified'`;
  const executable = join(process.env.SystemRoot || 'C:\\Windows', 'System32/WindowsPowerShell/v1.0/powershell.exe');
  const result = spawnSync(executable, ['-NoLogo', '-NoProfile', '-NonInteractive', '-Command', script], {
    encoding: 'utf8', timeout: 30000,
    env: { ...process.env, OSGK_RUNTIME_ACL_PATH: path, OSGK_RUNTIME_ACL_INITIALIZE: initialize ? '1' : '0' }
  });
  if (result.error || result.status !== 0 || result.stdout.trim() !== 'private-store-qualified') {
    const error = new Error(`runtime_store_not_private: powershell.exe ACL qualification failed (status ${result.status ?? 'unavailable'}, error ${result.error?.code ?? 'none'}); resolve the host prerequisite or unsafe store permissions explicitly, never by implicit repair`);
    error.code = 'runtime_store_not_private';
    throw error;
  }
}
