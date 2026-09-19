"""Attach Pilot tasks to objects already supporting the corresponding EA action.
No game files or EA tuning resources are replaced. Runtime dependency: the game only.
"""
import functools
import services
import sims4.log
from sims4.resources import Types
from sims4.tuning.instance_manager import InstanceManager

_LOG = sims4.log.Logger('ClearedForTakeoff', default_owner='szabike')
_INJECTIONS = __INJECTIONS__
_original_load = InstanceManager.load_data_into_class_instances


@functools.wraps(_original_load)
def _pilot_load(self, *args, **kwargs):
    result = _original_load(self, *args, **kwargs)
    if self.TYPE != Types.OBJECT:
        return result
    manager = services.get_instance_manager(Types.INTERACTION)
    pairs = []
    for base_id, custom_id in _INJECTIONS:
        base = manager.get(base_id)
        custom = manager.get(custom_id)
        if base is None or custom is None:
            _LOG.error('Pilot task unavailable: base {} custom {}', base_id, custom_id)
            continue
        pairs.append((base, custom))
    for tuning in self.types.values():
        existing = getattr(tuning, '_super_affordances', ())
        additions = tuple(custom for base, custom in pairs
                          if base in existing and custom not in existing)
        if additions:
            tuning._super_affordances = existing + additions
    return result


InstanceManager.load_data_into_class_instances = _pilot_load
