"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = exports.chooseAction = exports.ownChances = void 0;
const GoodyHuts_1 = require("../../GoodyHuts");
const growTribeCity_1 = require("../../lib/growTribeCity");
const Engine_1 = require("@civ-clone/core-engine/Engine");
const GoodyHutRegistry_1 = require("@civ-clone/core-goody-hut/GoodyHutRegistry");
const entering_1 = require("@civ-clone/base-goody-hut/lib/entering");
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const Action_1 = require("@civ-clone/core-goody-hut/Rules/Action");
const Discovered_1 = require("@civ-clone/core-goody-hut/Rules/Discovered");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const action_1 = require("./action");
const core_random_1 = require("@civ-clone/core-random");
const outcome_1 = require("../../lib/outcome");
/** How many outcomes Civilization II's own roll picks from (`lib/outcome`'s `rolled`): each add-on's outcome is one more. */
exports.ownChances = outcome_1.rolled.length;
/**
 * The action the hut performs for `unit`: Civilization II's own outcome, unless add-ons offer others (`Action` rules).
 *  Then one roll picks first, each of theirs as likely as each of the five Civilization II rolls among. With none, no
 *  roll is made, so the original's random numbers are drawn in the original's order.
 */
const chooseAction = (goodyHut, unit, ruleRegistry, randomNumberGenerator) => {
    var _a;
    const offered = ruleRegistry
        .get(Action_1.default)
        .filter((rule) => rule.validate(goodyHut, unit)), own = offered.find((rule) => rule.id() === action_1.OWN_OUTCOME), others = offered.filter((rule) => rule !== own), chances = own === undefined ? 0 : exports.ownChances, roll = others.length === 0
        ? 0
        : Math.floor(randomNumberGenerator() * (chances + others.length)), chosen = roll < chances ? own : others[roll - chances];
    return (_a = chosen === null || chosen === void 0 ? void 0 : chosen.process(goodyHut, unit)) !== null && _a !== void 0 ? _a : null;
};
exports.chooseAction = chooseAction;
// A hut opened: it goes, what it holds is performed (`chooseAction`), and the engine's listeners are told.
const getRules = (ruleRegistry = RuleRegistry_1.instance, goodyHutRegistry = GoodyHutRegistry_1.instance, engine = Engine_1.instance, randomNumberGenerator = core_random_1.instance, tribeCity = {}) => [
    new Discovered_1.default('civ2-goody-hut:goody-hut/discovered/remove', new Effect_1.default((0, entering_1.removeHut)(goodyHutRegistry))),
    new Discovered_1.default('civ2-goody-hut:goody-hut/discovered/outcome', new Effect_1.default((goodyHut, unit) => {
        const action = (0, exports.chooseAction)(goodyHut, unit, ruleRegistry, randomNumberGenerator);
        if (action !== null) {
            goodyHut.action(action);
        }
        // A tribe's city from 1000 AD is bigger, with some improvements.
        if (action instanceof GoodyHuts_1.City) {
            (0, growTribeCity_1.default)(goodyHut, {
                ...tribeCity,
                randomNumberGenerator,
                ruleRegistry,
            });
        }
    })),
    new Discovered_1.default('civ2-goody-hut:goody-hut/discovered/emit', new Effect_1.default((0, entering_1.emitHutDiscovered)(engine))),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=discovered.js.map