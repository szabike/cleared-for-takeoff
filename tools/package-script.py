import os
import py_compile
import sys
import zipfile

if sys.version_info[:2] != (3, 7):
    raise SystemExit('The installed Sims 4 build uses Python 3.7 bytecode. Use Python 3.7.')
out = sys.argv[1]
src = os.path.join(out, 'szabike_cleared_for_takeoff.py')
compiled = os.path.join(out, 'szabike_cleared_for_takeoff.pyc')
py_compile.compile(src, cfile=compiled, dfile='szabike_cleared_for_takeoff.py', doraise=True)
with zipfile.ZipFile(os.path.join(out, 'ClearedForTakeoff_PilotCareer.ts4script'), 'w', zipfile.ZIP_DEFLATED) as archive:
    archive.write(compiled, 'szabike_cleared_for_takeoff.pyc')
    archive.write(src, 'szabike_cleared_for_takeoff.py')
