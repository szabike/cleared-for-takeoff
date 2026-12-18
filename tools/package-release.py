"""Package only the explicitly listed player and editable source files."""
import hashlib
import json
from pathlib import Path
import zipfile

root = Path(__file__).resolve().parent.parent
version = json.loads((root / 'package.json').read_text(encoding='utf-8'))['version']
output = root / 'downloads'
output.mkdir(exist_ok=True)
report = json.loads((root / 'build/validation.json').read_text(encoding='utf-8'))
package = root / 'build/ClearedForTakeoff_PilotCareer.package'
assert hashlib.sha256(package.read_bytes()).hexdigest() == report['sha256']
assert report['status'] == 'PASS'
docs = ['README.md', 'CAREER-GUIDE.md', 'CAREER-GUIDE.html', 'VALIDATION.md']
player = [(f, f) for f in docs] + [
    ('build/ClearedForTakeoff_PilotCareer.package', 'ClearedForTakeoff_PilotCareer/ClearedForTakeoff_PilotCareer.package'),
    ('build/ClearedForTakeoff_PilotCareer.ts4script', 'ClearedForTakeoff_PilotCareer/ClearedForTakeoff_PilotCareer.ts4script'),
    ('build/validation.json', 'validation.json')]
source = [(f, f) for f in docs + ['BUILDING.md', '.gitignore', 'package.json', 'pnpm-lock.yaml']]
source += [(str(p.relative_to(root)), str(p.relative_to(root)))
           for p in sorted((root / 'source').glob('*')) if p.is_file()]
source += [('tools/' + f, 'tools/' + f) for f in [
    'build.cjs', 'extract.cjs', 'extract-data.cjs', 'inspect.cjs',
    'package-script.py', 'validate.cjs', 'test-injector.py', 'guide.cjs',
    'package-release.py', 'package-curseforge.py']]
for label, files in [('Player', player), ('Source', source)]:
    target = output / ('ClearedForTakeoff_PilotCareer_' + version + '_' + label + '.zip')
    with zipfile.ZipFile(str(target), 'w', zipfile.ZIP_DEFLATED) as archive:
        for src, dest in files:
            archive.write(str(root / src), dest.replace('\\', '/'))
    with zipfile.ZipFile(str(target)) as archive:
        assert archive.testzip() is None
        assert len(archive.namelist()) == len(files)
        assert not any('Probe' in name or 'reference/' in name
                       or 'node_modules/' in name for name in archive.namelist())
    print('{}: {} files, {} bytes, SHA256 {}'.format(
        target.name, len(files), target.stat().st_size,
        hashlib.sha256(target.read_bytes()).hexdigest()))
