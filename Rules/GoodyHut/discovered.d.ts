import { TribeCityDependencies } from '../../lib/growTribeCity';
import { Engine } from '@civ-clone/core-engine/Engine';
import { GoodyHutRegistry } from '@civ-clone/core-goody-hut/GoodyHutRegistry';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Discovered from '@civ-clone/core-goody-hut/Rules/Discovered';
import GoodyHut from '@civ-clone/core-goody-hut/GoodyHut';
import GoodyHutAction from '@civ-clone/core-goody-hut/Action';
import Unit from '@civ-clone/core-unit/Unit';
/** How many outcomes Civilization II's own roll picks from (`lib/outcome`'s `rolled`): each add-on's outcome is one more. */
export declare const ownChances: number;
/**
 * The action the hut performs for `unit`: Civilization II's own outcome, unless add-ons offer others (`Action` rules).
 *  Then one roll picks first, each of theirs as likely as each of the five Civilization II rolls among. With none, no
 *  roll is made, so the original's random numbers are drawn in the original's order.
 */
export declare const chooseAction: (
  goodyHut: GoodyHut,
  unit: Unit,
  ruleRegistry: RuleRegistry,
  randomNumberGenerator: () => number
) => GoodyHutAction | null;
export declare const getRules: (
  ruleRegistry?: RuleRegistry,
  goodyHutRegistry?: GoodyHutRegistry,
  engine?: Engine,
  randomNumberGenerator?: () => number,
  tribeCity?: Pick<
    TribeCityDependencies,
    'cityGrowthRegistry' | 'cityRegistry' | 'year'
  >
) => Discovered[];
export default getRules;
