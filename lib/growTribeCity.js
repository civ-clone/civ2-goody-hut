"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.growTribeCity = void 0;
const CityGrowthRegistry_1 = require("@civ-clone/core-city-growth/CityGrowthRegistry");
const CityRegistry_1 = require("@civ-clone/core-city/CityRegistry");
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const Year_1 = require("@civ-clone/core-game-year/Year");
const pickResearch_1 = require("@civ-clone/civ2-science/lib/pickResearch");
const core_random_1 = require("@civ-clone/core-random");
const rewards_1 = require("./rewards");
/** The city just made where `goodyHut` was grows to the size, and gets the improvements, `tribeCity` gives it. */
const growTribeCity = (goodyHut, { cityGrowthRegistry = CityGrowthRegistry_1.instance, cityRegistry = CityRegistry_1.instance, randomNumberGenerator = core_random_1.instance, ruleRegistry = RuleRegistry_1.instance, year = Year_1.instance, } = {}) => {
    const city = cityRegistry.getByTile(goodyHut.tile());
    if (city === null) {
        return;
    }
    const { size, improvements } = (0, rewards_1.tribeCity)(() => (0, pickResearch_1.cRand)(randomNumberGenerator), year.value());
    if (size > 1) {
        const cityGrowth = cityGrowthRegistry.getByCity(city);
        while (cityGrowth.size() < size) {
            cityGrowth.grow(goodyHut);
        }
    }
    improvements.forEach((Improvement) => new Improvement(city, ruleRegistry));
};
exports.growTribeCity = growTribeCity;
exports.default = exports.growTribeCity;
//# sourceMappingURL=growTribeCity.js.map