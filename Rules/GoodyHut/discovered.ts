import { City } from '../../GoodyHuts';
import growTribeCity, { TribeCityDependencies } from '../../lib/growTribeCity';
import {
  Engine,
  instance as engineInstance,
} from '@civ-clone/core-engine/Engine';
import {
  GoodyHutRegistry,
  instance as goodyHutRegistryInstance,
} from '@civ-clone/core-goody-hut/GoodyHutRegistry';
import {
  emitHutDiscovered,
  removeHut,
} from '@civ-clone/base-goody-hut/lib/entering';
import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import ActionRule from '@civ-clone/core-goody-hut/Rules/Action';
import Discovered from '@civ-clone/core-goody-hut/Rules/Discovered';
import Effect from '@civ-clone/core-rule/Effect';
import GoodyHut from '@civ-clone/core-goody-hut/GoodyHut';
import GoodyHutAction from '@civ-clone/core-goody-hut/Action';
import { OWN_OUTCOME } from './action';
import Unit from '@civ-clone/core-unit/Unit';
import { instance as rngInstance } from '@civ-clone/core-random';
import { rolled } from '../../lib/outcome';

/** How many outcomes Civilization II's own roll picks from (`lib/outcome`'s `rolled`): each add-on's outcome is one more. */
export const ownChances = rolled.length;

/**
 * The action the hut performs for `unit`: Civilization II's own outcome, unless add-ons offer others (`Action` rules).
 *  Then one roll picks first, each of theirs as likely as each of the five Civilization II rolls among. With none, no
 *  roll is made, so the original's random numbers are drawn in the original's order.
 */
export const chooseAction = (
  goodyHut: GoodyHut,
  unit: Unit,
  ruleRegistry: RuleRegistry,
  randomNumberGenerator: () => number
): GoodyHutAction | null => {
  const offered = ruleRegistry
      .get(ActionRule)
      .filter((rule) => rule.validate(goodyHut, unit)),
    own = offered.find((rule) => rule.id() === OWN_OUTCOME),
    others = offered.filter((rule) => rule !== own),
    chances = own === undefined ? 0 : ownChances,
    roll =
      others.length === 0
        ? 0
        : Math.floor(randomNumberGenerator() * (chances + others.length)),
    chosen = roll < chances ? own : others[roll - chances];

  return (chosen?.process(goodyHut, unit) as GoodyHutAction | void) ?? null;
};

// A hut opened: it goes, what it holds is performed (`chooseAction`), and the engine's listeners are told.
export const getRules = (
  ruleRegistry: RuleRegistry = ruleRegistryInstance,
  goodyHutRegistry: GoodyHutRegistry = goodyHutRegistryInstance,
  engine: Engine = engineInstance,
  randomNumberGenerator: () => number = rngInstance,
  tribeCity: Pick<
    TribeCityDependencies,
    'cityGrowthRegistry' | 'cityRegistry' | 'year'
  > = {}
): Discovered[] => [
  new Discovered(
    'civ2-goody-hut:goody-hut/discovered/remove',
    new Effect(removeHut(goodyHutRegistry))
  ),
  new Discovered(
    'civ2-goody-hut:goody-hut/discovered/outcome',
    new Effect((goodyHut: GoodyHut, unit: Unit): void => {
      const action = chooseAction(
        goodyHut,
        unit,
        ruleRegistry,
        randomNumberGenerator
      );

      if (action !== null) {
        goodyHut.action(action);
      }

      // A tribe's city from 1000 AD is bigger, with some improvements.
      if (action instanceof City) {
        growTribeCity(goodyHut, {
          ...tribeCity,
          randomNumberGenerator,
          ruleRegistry,
        });
      }
    })
  ),
  new Discovered(
    'civ2-goody-hut:goody-hut/discovered/emit',
    new Effect(emitHutDiscovered(engine))
  ),
];

export default getRules;
