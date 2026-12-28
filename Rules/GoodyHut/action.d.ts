import Action from '@civ-clone/core-goody-hut/Rules/Action';
import Dependencies from '../../lib/Dependencies';
/** The id of the rule that offers Civilization II's own outcome, which `discovered` tells from an add-on's by it. */
export declare const OWN_OUTCOME = 'civ2-goody-hut:goody-hut/action/outcome';
/**
 * What a hut offers the unit that opens it: Civilization II's one outcome (`lib/outcome`), which draws its random
 *  numbers as it's asked for, so a hut is asked once. An add-on offers another with an `Action` rule of its own, as it
 *  does to Civilization's huts.
 */
export declare const getRules: (
  dependencies: Dependencies,
  randomNumberGenerator?: () => number
) => Action[];
export default getRules;
