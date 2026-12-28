import { CityGrowthRegistry } from '@civ-clone/core-city-growth/CityGrowthRegistry';
import { CityRegistry } from '@civ-clone/core-city/CityRegistry';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import { Year } from '@civ-clone/core-game-year/Year';
import GoodyHut from '@civ-clone/core-goody-hut/GoodyHut';
export interface TribeCityDependencies {
  cityGrowthRegistry?: CityGrowthRegistry;
  cityRegistry?: CityRegistry;
  randomNumberGenerator?: () => number;
  ruleRegistry?: RuleRegistry;
  year?: Year;
}
/** The city just made where `goodyHut` was grows to the size, and gets the improvements, `tribeCity` gives it. */
export declare const growTribeCity: (
  goodyHut: GoodyHut,
  {
    cityGrowthRegistry,
    cityRegistry,
    randomNumberGenerator,
    ruleRegistry,
    year,
  }?: TribeCityDependencies
) => void;
export default growTribeCity;
