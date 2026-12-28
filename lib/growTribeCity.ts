import {
  CityGrowthRegistry,
  instance as cityGrowthRegistryInstance,
} from '@civ-clone/core-city-growth/CityGrowthRegistry';
import {
  CityRegistry,
  instance as cityRegistryInstance,
} from '@civ-clone/core-city/CityRegistry';
import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import { Year, instance as yearInstance } from '@civ-clone/core-game-year/Year';
import GoodyHut from '@civ-clone/core-goody-hut/GoodyHut';
import { cRand } from '@civ-clone/civ2-science/lib/pickResearch';
import { instance as randomNumberGeneratorInstance } from '@civ-clone/core-random';
import { tribeCity } from './rewards';

export interface TribeCityDependencies {
  cityGrowthRegistry?: CityGrowthRegistry;
  cityRegistry?: CityRegistry;
  randomNumberGenerator?: () => number;
  ruleRegistry?: RuleRegistry;
  year?: Year;
}

/** The city just made where `goodyHut` was grows to the size, and gets the improvements, `tribeCity` gives it. */
export const growTribeCity = (
  goodyHut: GoodyHut,
  {
    cityGrowthRegistry = cityGrowthRegistryInstance,
    cityRegistry = cityRegistryInstance,
    randomNumberGenerator = randomNumberGeneratorInstance,
    ruleRegistry = ruleRegistryInstance,
    year = yearInstance,
  }: TribeCityDependencies = {}
): void => {
  const city = cityRegistry.getByTile(goodyHut.tile());

  if (city === null) {
    return;
  }

  const { size, improvements } = tribeCity(
    (): number => cRand(randomNumberGenerator),
    year.value()
  );

  if (size > 1) {
    const cityGrowth = cityGrowthRegistry.getByCity(city);

    while (cityGrowth.size() < size) {
      cityGrowth.grow(goodyHut);
    }
  }

  improvements.forEach((Improvement) => new Improvement(city, ruleRegistry));
};

export default growTribeCity;
