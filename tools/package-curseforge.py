"""Create a CurseForge upload containing only the two functional mod files."""
import hashlib
import json
from pathlib import Path
import zipfile

root = Path(__file__).resolve().parent.parent
stem = 'ClearedForTakeoff_PilotCareer'
pkg_meta = json.loads((root / 'package.json').read_text(encoding='utf-8'))
version = pkg_meta['version']
report = json.loads((root / 'build/validation.json').read_text(encoding='utf-8'))
package = root / 'build' / (stem + '.package')
assert report['status'] == 'PASS'
assert hashlib.sha256(package.read_bytes()).hexdigest() == report['sha256']
downloads = root / 'downloads'
downloads.mkdir(exist_ok=True)
output = downloads / (stem + '_' + version + '_CurseForge.zip')
with zipfile.ZipFile(str(output), 'w', zipfile.ZIP_DEFLATED) as archive:
    for ext in ('package', 'ts4script'):
        name = stem + '.' + ext
        archive.write(str(root / 'build' / name), stem + '/' + name)
with zipfile.ZipFile(str(output)) as archive:
    assert archive.testzip() is None
    assert len(archive.namelist()) == 2
print(str(output))
print('Verified: exactly two functional mod files; no guides, images, or source files.')
