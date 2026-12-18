"""Mock only the injection boundary. The actual game separately validates tuning loading."""
import sys, types, runpy

class Types:
    OBJECT = 1
    INTERACTION = 2

class FakeLogger:
    def __init__(self, *args, **kwargs): pass
    def error(self, *args): pass

class FakeManager:
    calls = 0
    def __init__(self, kind, tunings=None):
        self.TYPE = kind
        self.types = tunings or {}
    def load_data_into_class_instances(self, *args, **kwargs):
        self.calls += 1
        return 'original-result'
    def get(self, key): return self.types.get(key)

for name in ('services', 'sims4', 'sims4.log', 'sims4.resources', 'sims4.tuning', 'sims4.tuning.instance_manager'):
    sys.modules[name] = types.ModuleType(name)
sys.modules['sims4'].log = sys.modules['sims4.log']
sys.modules['sims4.log'].Logger = FakeLogger
sys.modules['sims4.resources'].Types = Types
sys.modules['sims4.tuning.instance_manager'].InstanceManager = FakeManager
affordances = FakeManager(Types.INTERACTION)
sys.modules['services'].get_instance_manager = lambda kind: affordances
ns = runpy.run_path(sys.argv[1])
pairs = ns['_INJECTIONS']
for base, custom in pairs:
    affordances.types.setdefault(base, object())
    affordances.types[custom] = object()
computer = types.SimpleNamespace(_super_affordances=(affordances.get(13187),))
unrelated = types.SimpleNamespace(_super_affordances=(object(),))
manager = FakeManager(Types.OBJECT, {1:computer, 2:unrelated, 3:object()})
before = unrelated._super_affordances
assert manager.load_data_into_class_instances('packs') == 'original-result'
expected = 1 + sum(base == 13187 for base, custom in pairs)
assert len(computer._super_affordances) == expected
assert unrelated._super_affordances == before
manager.load_data_into_class_instances()
assert len(computer._super_affordances) == expected, 'Duplicate injection on reload'
assert manager.calls == 2
other = FakeManager(999, {1:computer})
other.load_data_into_class_instances()
assert len(computer._super_affordances) == expected
print('PASS: chained loader, matching object injection, unrelated objects, non-object managers, idempotence')
