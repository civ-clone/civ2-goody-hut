import Action from '@civ-clone/core-goody-hut/Rules/Action';
import Dependencies from '../../lib/Dependencies';
import Effect from '@civ-clone/core-rule/Effect';
import GoodyHut from '@civ-clone/core-goody-hut/GoodyHut';
import GoodyHutAction from '@civ-clone/core-goody-hut/Action';
import Unit from '@civ-clone/core-unit/Unit';
import hutAction from '../../lib/action';
import { instance as rngInstance } from '@civ-clone/core-random';

/** The id of the rule that offers Civilization II's own outcome, which `discovered` tells from an add-on's by it. */
export const OWN_OUTCOME = 'civ2-goody-hut:goody-hut/action/outcome';

/**
 * What a hut offers the unit that opens it: Civilization II's one outcome (`lib/outcome`), which draws its random
 *  numbers as it's asked for, so a hut is asked once. An add-on offers another with an `Action` rule of its own, as it
 *  does to Civilization's huts.
 */
export const getRules = (
  dependencies: Dependencies,
  randomNumberGenerator: () => number = rngInstance
): Action[] => [
  new Action(
    OWN_OUTCOME,
    new Effect(
      (goodyHut: GoodyHut, unit: Unit): GoodyHutAction =>
        hutAction(dependencies, goodyHut, unit, randomNumberGenerator)
    )
  ),
];

export default getRules;
