set -u
P=/tmp/t14/primary; C=$(git rev-parse HEAD); B=206cf79703dd5a99a5aae718462c68ee670473d1; T=$(git -C $P rev-parse origin/main)
echo "C=$C B=$B T=$T cwd=$(pwd)"
echo "== integration-check run"; $P/osgk integration-check run --ref $C --json > /tmp/t14/ic.json 2>/tmp/t14/ic.err; echo "rc=$?"; head -c 1500 /tmp/t14/ic.json; echo; tail -3 /tmp/t14/ic.err
echo "== integrate-paths"; $P/osgk integrate-paths --tip $C --base $B --expected-default $T --json > /tmp/t14/ip.json 2>/tmp/t14/ip.err; echo "rc=$?"; head -c 1500 /tmp/t14/ip.json; echo; tail -3 /tmp/t14/ip.err
echo "== integrate"
ARGS=$(node -e "const p=JSON.parse(require('fs').readFileSync('/tmp/t14/ip.json','utf8')).paths;console.log(p.map(x=>'--path '+JSON.stringify(x)).join(' '))")
eval "$P/osgk integrate --branch change/governed-cutover --tip $C --base $B --expected-default $T $ARGS --json" > /tmp/t14/int.json 2>/tmp/t14/int.err; echo "rc=$?"; head -c 2500 /tmp/t14/int.json; echo; tail -5 /tmp/t14/int.err
