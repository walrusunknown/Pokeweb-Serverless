import { installVsBanners, vsInstalled } from "../pokeweb/vsBanners";
import { pwtPatchKeys, pwtPatches, pwtPatchStatus, installPwtPatch } from "../pokeweb/pwtExpansion";
import { attachOverworldSpriteImport, overworldSpriteImportControls } from "./pokemonOverworldSpriteImport";
import {renderPmcCapacity,formatPmcKiB} from "./pmcCapacity";
import { attachNaturePaletteInstaller, renderNaturePaletteInstaller } from "./naturePaletteInstaller";
import { naturePalettesSupported } from "../pokeweb/naturePaletteModel";
import {getPmcMemoryEstimate} from "../pokeweb/pmcMemoryModel";
import { typeIconBorderHex, typeIconPreview, DEFAULT_TYPE_ICON_BORDER, DEFAULT_BW1_TYPE_ICON_BORDER } from "../pokeweb/typeIconAppearance";
import { getTrainerFieldConditionsStatus } from "../pokeweb/trainerFieldConditionsModel";
import { frostbiteSnowStatus, installFrostbiteSnowPatch } from "../pokeweb/frostbiteSnowModel";
import { configureCriticalHits, getCriticalHitPatchStatus } from "../pokeweb/criticalHitModel";
import { attachTrainerFieldInstaller, renderTrainerFieldInstaller } from "./trainerFieldConditions";
import { getDebugSaveFlagStatus, installDebugSaveFlag, parseDebugSaveFlag, uninstallDebugSaveFlag } from "../pokeweb/debugSaveFlagModel";
import { renderInlineStatus as renderStatusBadge } from "./inlineStatus";
import { installCodeInjectionPatch, withProjectMutationLock } from "../pokeweb/codeInjectionInstall";
import { installPokemonOverworldSprites, pokemonOverworldSpritesStatus } from "../pokeweb/pokemonOverworldSprites";
import { getPartyQuickActionsStatus, installPartyQuickActions, disablePartyQuickActions, uninstallPartyQuickActions, parsePartyToolbarHideFlag, PARTY_TOOLBAR_SECTIONS } from "../pokeweb/partyQuickActionsModel";
import {
  detectBundledFormEvolutionDll,
  canUninstallDoubleBattleFix,
  detectBundledDoubleBattleFixDll,
  uninstallDoubleBattleFix,
  detectBundledBgmToggleDll,
  detectBundledOverworldWeatherRuntime,
  getPmcInstallStatus,
  getPmcHeapExpansionStatus,
  getFiveBoxPmcStatus,
  setFiveBoxPmcMode,
  setEffectsGameHeap,
  expandPmcHeapAllocation,
  getPmcUpdateConfirmationMessage,
  installBundledOverworldWeatherRuntime,
  installBundledBgmToggleDll,
  installBundledPmc,
  listCodeInjectionDlls,
  prepareBw2FormEvolutionCodeInjection,
  stageBundledDoubleBattleFixDll,
  stageCodeInjectionDll,
  type CodeInjectionDllTarget,
} from "../pokeweb/pmcModel";
import {
  canUninstallPwanRuntime,
  getPwanRuntimeStatus,
  installPwanRuntime,
  uninstallPwanRuntime,
} from "../pokeweb/pwanAnimationModel";
import {
  canUninstallTrainerPwanRuntime,
  getTrainerPwanRuntimeStatus,
  installTrainerPwanRuntime,
  uninstallTrainerPwanRuntime,
} from "../pokeweb/trainerPwanAnimationModel";
import { detectTrainerPwanCompatibility } from "../pokeweb/trainerPwanCompatibilityModel";
import {
  canUninstallBattleLog,
  getBattleLogInstallStatus,
  installBattleLog,
  uninstallBattleLog,
} from "../pokeweb/battleLogModel";
import {
  MENU_EVOLUTION_TITLE,
  canUninstallMenuEvolution,
  getMenuEvolutionInstallStatus,
  installMenuEvolution,
  uninstallMenuEvolution,
} from "../pokeweb/menuEvolutionModel";
import {
  getTagBattleStabilizationStatus,
  installTagBattleStabilization,
  uninstallTagBattleStabilization,
} from "../pokeweb/tagBattleStabilizationModel";
import { getRotationBattleAiStatus, stageRotationBattleAi, uninstallRotationBattleAi } from "../pokeweb/rotationBattleAiModel";
import { applyAbilityStorageFix, getAbilityStorageFixStatus } from "../pokeweb/abilityStorageFixModel";
import { getAutoHmFieldUsageStatus, installAutoHmFieldUsage, uninstallAutoHmFieldUsage } from "../pokeweb/autoHmFieldUsageModel";
import { getPortaPcStatus, installPortaPc, uninstallPortaPc } from "../pokeweb/portaPcModel";
import { CGEAR_QUICK_ACTIONS_VERSION, getCGearQuickActionsStatus, installCGearQuickActions, disableCGearQuickActions, removeCGearQuickActions } from "../pokeweb/cgearQuickActionsModel";
import { CGEAR_QUICK_ACTIONS_BW1_VERSION } from "../pokeweb/cgearQuickActionsBw1Model";
import { getPokenavStatus, installPokenav, disablePokenav } from "../pokeweb/pokenavModel";
import { getNuzlockeEncountersStatus,installNuzlockeEncounters,disableNuzlockeEncounters } from "../pokeweb/nuzlockeEncountersModel";
import { getLearnsetViewerStatus, installLearnsetViewer, uninstallLearnsetViewer, type LearnsetUpperLayout } from "../pokeweb/learnsetViewerModel";
import { getSummaryStatViewerStatus, installSummaryStatViewer, uninstallSummaryStatViewer, SUMMARY_STAT_VIEWER_VERSION } from "../pokeweb/summaryStatViewerModel";
import { getInfiniteCandyStatus, getInstalledInfiniteCandyItemId, installInfiniteCandy } from "../pokeweb/infiniteCandyModel";
import { getLevelCapsStatus, installLevelCaps } from "../pokeweb/levelCapsModel";
import { getTrainerLevelCapsStatus, installTrainerLevelCaps } from "../pokeweb/trainerLevelCapsModel";
import { canUninstallForgettableHmsPmc, getForgettableHmsPmcStatus, stageForgettableHmsPmc, uninstallForgettableHmsPmc } from "../pokeweb/forgettableHmsRuntime";
import { getShinyOddsStatus, SHINY_ODDS_MAX_ROLLS, stageShinyOdds, wildShinyChance } from "../pokeweb/shinyOddsModel";
import { getTrainerCustomizationStatus, installTrainerCustomization } from "../pokeweb/trainerCustomizationModel";
import { applyChallengeModeStatsFix, getChallengeModeStatsStatus } from "../pokeweb/challengeModeStatsModel";
import { getBw2ApFixStatus, setBw2ApFix } from "../pokeweb/bw2ApFixModel";
import { applyEarlyChallengeMode, getEarlyChallengeModeStatus } from "../pokeweb/earlyChallengeModeModel";
import { applyEarlyNationalDex, getEarlyNationalDexStatus } from "../pokeweb/earlyNationalDexModel";
import { getPwtSixPokemonStatus, installPwtSixPokemon } from "../pokeweb/pwtSixPokemonRuntime";
import { getPwtAbilityStatus, installPwtAbilitySelection } from "../pokeweb/pwtAbilityRuntime";
import { getAutorunStatus, stageAutorun, uninstallAutorun } from "../pokeweb/autorunModel";
import { getItemExpansionStatus, isItemExpansionInstalled, stageItemExpansion, uninstallItemExpansion } from "../pokeweb/itemExpansionModel";
import { getTrainingItemsStatus, stageTrainingItems } from "../pokeweb/trainingItemsModel";
import { addFairyTypeSupport, addMoveExpansion, detectFairyTypePatch, detectForgettableHmPatch, makeHmsForgettable, type RomPatchApplyResult } from "../pokeweb/romPatchModel";
import { getSeasonPolicyStatus, LOCKED_SEASONS, setSeasonPolicy, type SeasonPolicy } from "../pokeweb/seasonPolicyModel";
import { getCascadePersonalMigrationStatus, migrateCascadePersonalData } from "../pokeweb/cascadeWhitePersonalModel";
import { detectMoveExpansionPatch } from "../pokeweb/moveExpansionPatch";
import moveAnimationCredits from "../assets/data/white2upgradeGen6MoveAnimationsCredits.json";
import { getMegaBattleMessageGroups, megaBattleMessageBank, MEGA_BATTLE_MESSAGE_TYPES, saveMegaBattleMessageText, stageMegaBattleMessages, stageMegaRuntimeOnly } from "../pokeweb/megaBattleMessages";
import { MEGA_CREDITS, canUseMegaEvolutionInstaller, getMegaEvolutionStatus, setMegaEvolutionConfig, stageMegaEvolution, uninstallMegaEvolution, type MegaRoute } from "../pokeweb/megaEvolutionModel";
import { GMAX_MEGAS, MEGA_RING_ITEM, UNIVERSAL_STONES, getMegaContentStatus, installMegaContent, stageMegaAnimation, stageMegaExtras, stageMegaRing } from "../pokeweb/megaContentModel";
import { REGIONAL_FORMS, getRegionalFormsStatus, installRegionalForms, regionalFamilies } from "../pokeweb/regionalFormsModel";
import { canUseSpeciesExpansionInstaller, getSpeciesExpansionStatus, installSpeciesExpansion, speciesExpansionFamilies } from "../pokeweb/speciesExpansionModel";
import { abilityExpansionRows, canUseAbilityExpansionInstaller, getAbilityExpansionStatus, stageAbilityExpansion } from "../pokeweb/abilityExpansionModel";
import { downloadBytes } from "../pokeweb/fileSystemModel";
import { getIntroSkipStatus, stageIntroSkip, uninstallIntroSkip } from "../pokeweb/introSkipModel";
import { TESTING_PATCHES, getTestingPatchStatus, installTestingPatch, uninstallTestingPatch, type TestingPatchId } from "../pokeweb/testingPatchesModel";
import { getBattleTypeHudStatus, installBattleTypeHud, uninstallBattleTypeHud, getMoveEffectivenessStatus, installMoveEffectiveness, uninstallMoveEffectiveness, DEFAULT_MOVE_HIGHLIGHT_COLORS, moveHighlightRgb555, typeIconVariantHasBorder, type MoveHighlightColors, type TypeIconVariant } from "../pokeweb/battleTypeHudModel";
import { getQuickPokeBallStatus, installQuickPokeBall, uninstallQuickPokeBall } from "../pokeweb/quickPokeBallModel";
import { detectAnimStreamsCompatibility, hasAnimStreamsRuntime } from "../pokeweb/animStreamsModel";
import {
  pwanCompatibilityFailureSummary,
  type PwanCompatibilityCheck,
  type PwanCompatibilityReport,
} from "../pokeweb/pwanCompatibilityModel";
import { loadActiveRomBytes } from "../pokeweb/persistence";
import type { ProjectState } from "../pokeweb/projectStore";
import { renderCodeInjectionUpdates } from "./codeInjectionUpdates";
import { escapeHtml } from "./dom";
import { creditHtml } from "./creditLinks";

/** A card without a badge is ready to install: "Ready" only restated that nothing is installed yet. */
function renderInlineStatus(label: string, options?: Parameters<typeof renderStatusBadge>[1]): string {
  return label === "Ready" ? "" : renderStatusBadge(label, options);
}

const US_GEN5 = "US Black, White, Black 2, and White 2";
const US_BW2 = "US Black 2 and White 2";
const US_GEN5_REV0 = `${US_GEN5} (revision 0)`;
const US_BW2_REV0 = `${US_BW2} (revision 0)`;

function supportedRomsFact(roms: string): string {
  return `<div><span>Supported ROMs</span><strong>${escapeHtml(roms)}</strong></div>`;
}

function renderSupportedRoms(roms: string): string {
  return `<div class="code-injection-facts">${supportedRomsFact(roms)}</div>`;
}

const codeInjectionHydrationProjects = new WeakSet<ProjectState>();
const typeIconSolidPreview = new URL("../assets/codeinjection/type-icons-solid-preview.png", import.meta.url).href;
const typeIconBattlePreviews = {
  letters: {
    singles: new URL("../assets/codeinjection/showcase/type-icons-letters-singles.png", import.meta.url).href,
    triples: new URL("../assets/codeinjection/showcase/type-icons-letters-triples.png", import.meta.url).href,
  },
  circular: {
    singles: new URL("../assets/codeinjection/showcase/type-icons-circular-singles.png", import.meta.url).href,
    triples: new URL("../assets/codeinjection/showcase/type-icons-circular-triples.png", import.meta.url).href,
  },
  solid: {
    singles: new URL("../assets/codeinjection/showcase/type-icons-solid-singles.png", import.meta.url).href,
    triples: new URL("../assets/codeinjection/showcase/type-icons-solid-triples.png", import.meta.url).href,
  },
  chips: {
    singles: new URL("../assets/codeinjection/showcase/type-icons-chips-singles.png", import.meta.url).href,
    triples: new URL("../assets/codeinjection/showcase/type-icons-chips-triples.png", import.meta.url).href,
  },
};
const TYPE_ICON_STYLES: readonly (readonly [TypeIconVariant, string, string])[] = [
  ["letters", "Hexagonal letters", "All 18 lettered hexagonal type icons"],
  ["circular", "Circular icons", "All 18 circular symbol type icons"],
  ["solid", "Angular HUD wedges", "Angular dual-type HUD wedge examples"],
  ["chips", "Italic chips", "All 18 italic chip type icons"],
];
const summaryShowcase = [
  [new URL("../assets/codeinjection/showcase/summary-ivs.png", import.meta.url).href, "White 2 Summary IVs with the six stored individual values", 256, 132],
  [new URL("../assets/codeinjection/showcase/summary-evs.png", import.meta.url).href, "White 2 Summary EVs with the six stored effort values", 256, 132],
] as const;

const patchShowcases = {
  summary: summaryShowcase,
  summaryBw2: [
    ...summaryShowcase,
    [new URL("../assets/codeinjection/showcase/summary-hidden-power.png", import.meta.url).href, "White 2 Summary showing Dark-type Hidden Power with 70 BP", 256, 132],
  ],
  party: [
    [new URL("../assets/codeinjection/showcase/enhanced-menu.png", import.meta.url).href, "White 2 party commands including EVOLVE and RELEARN", 104, 170],
    [new URL("../assets/codeinjection/showcase/party-toolbar.png", import.meta.url).href, "Party Toolbar leveling confirmation and HP, experience, healing, and status controls", 256, 77],
  ],
  learnset: [
    [new URL("../assets/codeinjection/showcase/learnset-info.png", import.meta.url).href, "Learnset Viewer base stats, abilities, evolution family, and evolution requirement", 256, 142],
    [new URL("../assets/codeinjection/showcase/learnset-moves.png", import.meta.url).href, "Learnset Viewer move types, learn levels, and maximum PP", 256, 102],
  ],
  quickPokeBall: [
    [new URL("../assets/codeinjection/showcase/quick-poke-ball-idle.png", import.meta.url).href, "White 2 wild battle with the Quick Poké Ball tab showing 12 Poké Balls", 256, 134],
    [new URL("../assets/codeinjection/showcase/quick-poke-ball-cycling.png", import.meta.url).href, "The tab highlights in blue while cycling balls, with the Master Ball selected", 256, 134],
  ],
  pokenav: [
    [new URL("../assets/codeinjection/showcase/pokenav-info.png", import.meta.url).href, "Pokenav species stats, abilities, and Patrat's combined 50% encounter chance", 250, 133],
    [new URL("../assets/codeinjection/showcase/pokenav-encounters.png", import.meta.url).href, "Pokenav encounter method tabs and Route 19's native Grass encounters", 250, 139],
  ],
} as const;

function renderPatchShowcase(kind: keyof typeof patchShowcases): string {
  return `<div class="code-injection-showcase">${patchShowcases[kind].map(([src, alt, width, height]) =>
    `<img src="${src}" alt="${escapeHtml(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async">`,
  ).join("")}</div>`;
}

const singlesMovePreview = new URL("../assets/codeinjection/showcase/move-effectiveness.png", import.meta.url).href;
const doublesTargetPreview = new URL("../assets/codeinjection/showcase/move-effectiveness-doubles.png", import.meta.url).href;
const moveHighlightOptions = [
  ["superEffective", "Super effective", new URL("../assets/codeinjection/showcase/move-effectiveness-mask-super.png", import.meta.url).href],
  ["notVeryEffective", "Not very effective", new URL("../assets/codeinjection/showcase/move-effectiveness-mask-resisted.png", import.meta.url).href],
  ["immune", "Immune / no damage", new URL("../assets/codeinjection/showcase/move-effectiveness-mask-immune.png", import.meta.url).href],
] as const;

function moveHighlightPreviewColor(color: string): string {
  return typeIconBorderHex(moveHighlightRgb555(color));
}

function renderMoveEffectivenessPreviews(colors: MoveHighlightColors): string {
  return `<div class="code-injection-showcase move-effectiveness-previews">
    <figure>
      <div class="move-effectiveness-preview-image">
        <img src="${singlesMovePreview}" alt="Move names showing super-effective, resisted, immune, and neutral attacks against Gyarados" width="256" height="94" loading="lazy" decoding="async">
        ${moveHighlightOptions.map(([key, , mask]) => `<span aria-hidden="true" data-move-highlight-glyph="${key}" style="--move-glyph-mask: url('${mask}'); background-color: ${moveHighlightPreviewColor(colors[key])}"></span>`).join("")}
      </div>
      <figcaption>Singles move selection</figcaption>
    </figure>
    <figure>
      <img src="${doublesTargetPreview}" alt="Doubles target grid with the selected move shown in a white nameplate at the bottom" width="256" height="192" loading="lazy" decoding="async">
      <figcaption>Doubles target selection</figcaption>
    </figure>
  </div>`;
}

const codeInjectionTabs = [
  { id: "infrastructure", label: "Infrastructure and Dependencies" },
  { id: "graphics", label: "Graphical/UI Enhancements" },
  { id: "quality-of-life", label: "Quality of Life" },
  { id: "major-features", label: "Major Features/Expansions" },
  { id: "add-ons", label: "Minor Features/Add-ons" },
  { id: "pwt-enhancements", label: "PWT Enhancements" },
  { id: "debug-helpers", label: "Debug Helpers" },
  { id: "updates", label: "Updates Available" },
] as const;
type CodeInjectionTab = (typeof codeInjectionTabs)[number]["id"];
const activeCodeInjectionTabs = new WeakMap<HTMLElement, CodeInjectionTab>();
const showUnsupportedCodeInjectionPatches = new WeakMap<ProjectState, boolean>();

const pendingTypeIcons = new WeakMap<ProjectState, { variant: TypeIconVariant; borderColor: string }>();
const pendingLearnsetLayouts = new WeakMap<ProjectState, LearnsetUpperLayout>();
const learnsetLayouts = [
  { layout: "classic", label: "Classic", bw1: new URL("../assets/codeinjection/showcase/learnset-bw1-classic.png", import.meta.url).href, bw2: new URL("../assets/codeinjection/showcase/learnset-classic.png", import.meta.url).href },
  { layout: "three-cards", label: "Three cards", bw1: new URL("../assets/codeinjection/showcase/learnset-bw1-three-cards.png", import.meta.url).href, bw2: new URL("../assets/codeinjection/showcase/learnset-three-cards.png", import.meta.url).href },
] as const;
const pendingCandyItemIds = new WeakMap<ProjectState, number>();

export function renderCodeInjectionEditor(project: ProjectState, root: HTMLElement, onDirty: () => void): void {
  const activeTab = activeCodeInjectionTabs.get(root) ?? "infrastructure";
  const showUnsupported = showUnsupportedCodeInjectionPatches.get(project) ?? project.session.baseRom !== "BW";
  const patchVisibility = (supported: boolean): string =>
    `data-code-injection-supported="${supported}"${!supported && !showUnsupported ? " hidden" : ""}`;
  const emptyCategoryMessage = `<div class="code-injection-empty" data-code-injection-empty hidden>No supported patches in this category. Enable “Show unsupported patches” in the sidebar to view all patches.</div>`;
  const status = getPmcInstallStatus(project);
  const effectsGameHeap = Boolean(project.codeInjection?.pmc?.effectsGameHeap);
  const showEffectsHeap = status.installed && status.overlayId === 344 && ["IREO", "IRDO"].includes(project.romInfo.idCode)
    && (project.originalRomBytes?.[30] ?? 0) === 0;
  const heapExpansion = getPmcHeapExpansionStatus(project);
  const heapExpansionLabel = heapExpansion.available
    ? `Expand PMC Heap Allocation (+${heapExpansion.targetCapKiB - heapExpansion.capKiB}kb)`
    : "Expand PMC Heap Allocation";
  const fiveBox = getFiveBoxPmcStatus(project);
  const fiveBoxDetail = fiveBox.legacy ? "Update PMC to migrate Pokémon from boxes 6–24."
    : fiveBox.enabled ? "DS-mode export. Saving clears boxes 6–24 after moving any Pokémon that fit into Box 5."
      : "Repurposes PC box 6-24 for more PMC Heap";
  const install = <T>(stage: (candidate: ProjectState) => T | Promise<T>) => installCodeInjectionPatch(project, stage);
  const modules = listCodeInjectionDlls(project);
  const memory=status.installed?getPmcMemoryEstimate(project):undefined;
  const formEvolutionStatus = detectBundledFormEvolutionDll(project);
  const formEvolutionInstalled = formEvolutionStatus === "patched";
  const doubleBattleFixStatus = detectBundledDoubleBattleFixDll(project);
  const doubleBattleFixSupported = status.supported && doubleBattleFixStatus !== "unsupported";
  const bgmToggleStatus = detectBundledBgmToggleDll(project);
  const bgmToggleSupported = bgmToggleStatus !== "unsupported";
  const forgettableHmsStatus = getForgettableHmsPmcStatus(project);
  const autoHmFieldUsage = getAutoHmFieldUsageStatus(project);
  const seasonStatus = getSeasonPolicyStatus(project);
  const activeLockedSeason = LOCKED_SEASONS.find(season => season === seasonStatus.policy);
  const shinyOddsStatus = getShinyOddsStatus(project);
  const challengeStats = getChallengeModeStatsStatus(project);
  const bw2ApFix = getBw2ApFixStatus(project);
  const earlyChallengeMode = getEarlyChallengeModeStatus(project);
  const pokemonOverworldSprites = pokemonOverworldSpritesStatus(project);
  const earlyNationalDex = getEarlyNationalDexStatus(project);
  const pwtSixPokemonStatus = getPwtSixPokemonStatus(project);
  const pwtAbilityStatus = getPwtAbilityStatus(project);
  const autorunStatus = getAutorunStatus(project);
  const itemExpansionStatus = getItemExpansionStatus(project);
  const trainingItemsStatus = getTrainingItemsStatus(project);
  const introSkipStatus = getIntroSkipStatus(project);
  const megaStatus = getMegaEvolutionStatus(project);
  const trainerCustomization = getTrainerCustomizationStatus(project);
  const moveExpansionStatus = detectMoveExpansionPatch(project);
  const fairyStatus = detectFairyTypePatch(project);
  const bw1HmStatus = detectForgettableHmPatch(project);
  const cascadeStatus = getCascadePersonalMigrationStatus(project);
  const megaContentStatus = getMegaContentStatus(project);
  const regionalStatus = getRegionalFormsStatus(project);
  const families = regionalStatus.supported ? regionalFamilies(project) : [];
  const speciesStatus = getSpeciesExpansionStatus(project);
  const speciesFamilies = speciesStatus.supported && canUseSpeciesExpansionInstaller() ? speciesExpansionFamilies(project) : [];
  const speciesTotal = speciesFamilies.reduce((sum, family) => sum + family.members.length, 0);
  const abilityStatus = canUseAbilityExpansionInstaller() ? getAbilityExpansionStatus(project) : undefined;
  const abilityRows = abilityStatus?.supported ? abilityExpansionRows(project) : [];
  const megaConfig = project.codeInjection?.megaEvolution;
  const megaSpriteCredits = megaConfig?.content?.forms.flatMap(({ name, credits }) => credits ? [{ name, ...credits }] : []) ?? [];
  const megaNeedsUpdate = !megaStatus.installed || megaStatus.updateAvailable || megaContentStatus.animationMissing || megaContentStatus.ringMissing || megaContentStatus.universalMissing;
  const gmaxComplete = megaContentStatus.gmaxForms >= GMAX_MEGAS.length;
  const megaInstallEnabled = megaContentStatus.installed ? megaStatus.compatible && megaNeedsUpdate : megaContentStatus.ready;
  const showMegaRuntimeInstall = !megaContentStatus.installed && (!megaStatus.installed || megaStatus.updateAvailable);
  const megaRuntimeButtonLabel = megaStatus.installed ? "Update Mega Runtime" : "Install Runtime Only";
  const megaMessagesOpen = root.querySelector<HTMLDetailsElement>(".code-injection-mega-messages")?.open ?? false;
  const megaRoutesOpen = root.querySelector<HTMLDetailsElement>(".code-injection-mega-routes")?.open ?? !megaContentStatus.installed;
  const forgettableHmsSupported = forgettableHmsStatus !== "unsupported";
  const infiniteCandyStatus = getInfiniteCandyStatus(project, pendingCandyItemIds.get(project));
  const infiniteCandyItemId = infiniteCandyStatus.itemId ?? getInstalledInfiniteCandyItemId(project) ?? 622;
  const levelCapsStatus = getLevelCapsStatus(project);
  const trainerLevelCapsStatus = getTrainerLevelCapsStatus(project);
  const debugFlag = getDebugSaveFlagStatus(project);
  const testingPatchCard = (id: TestingPatchId) => {
    const patch = TESTING_PATCHES[id];
    const state = getTestingPatchStatus(project, id);
    return `<section class="code-injection-panel" ${patchVisibility(state.supported)}>
      <div class="code-injection-panel__header"><div>
        <h2>${escapeHtml(patch.title)}</h2><p>${escapeHtml(patch.description)}</p>
      </div>${renderInlineStatus(state.installed ? "Installed" : state.compatible ? "Ready" : state.supported ? "Incompatible" : "Unsupported", { className: "code-injection-status" })}</div>
      <div class="code-injection-facts">${supportedRomsFact("US White 2 (revision 0)")}<div><span>Version</span><strong>0.1.0 alpha</strong></div></div>
      <p>${escapeHtml(state.message)}</p>
      <div class="code-injection-actions">
        <button class="btn -primary" id="install-${id}-btn" type="button" ${state.compatible && !state.installed ? "" : "disabled"}>${state.installed ? "Installed" : `Install ${escapeHtml(patch.title)}`}</button>
        ${state.canUninstall ? `<button class="btn -default" id="uninstall-${id}-btn" type="button">Remove</button>` : ""}
        <div class="code-injection-note" id="${id}-note" aria-live="polite"></div>
      </div></section>`;
  };
  const trainerFieldStatus = getTrainerFieldConditionsStatus(project);
  const criticalHits = getCriticalHitPatchStatus(project);
  const frostbiteSnowCards = (["frostbite", "snow", "modern_status"] as const).map(id => {
    const state = frostbiteSnowStatus(project, id);
    const name = id === "snow" ? "Snow" : id === "frostbite" ? "Frostbite" : "Modern Status Effects";
    const description = id === "snow" ? "Replaces Hail with Snow and gives Ice types 1.5× Defense."
      : id === "frostbite" ? "Replaces Freeze with a status that reduces special damage and chips HP each turn."
      : "Applies Pokémon Champions status rules. Frostbite takes precedence when installed.";
    const action = state.updateAvailable ? `Update ${name}` : `Install ${name}`;
    return `<section class="code-injection-panel" ${patchVisibility(state.supported)}>
      <div class="code-injection-panel__header"><div><h2>${name}</h2><p>${description}</p></div>
        ${renderInlineStatus(state.updateAvailable ? "Update available" : state.installed ? "Installed" : state.supported ? "Ready" : "Unsupported", { className: "code-injection-status" })}</div>
      ${renderSupportedRoms(US_GEN5_REV0)}
      <div class="code-injection-actions"><button class="btn -primary" type="button" data-install-battle-climate="${id}" ${state.supported && (!state.installed || state.updateAvailable) ? "" : "disabled"}>${action}</button>
      <div class="code-injection-note" role="status"></div></div>
    </section>`;
  }).join("");
  const tagBattleStatus = getTagBattleStabilizationStatus(project);
  const rotationBattleAi = getRotationBattleAiStatus(project);
  const abilityStorageFix = getAbilityStorageFixStatus(project);
  const tagBattleCanInstall = tagBattleStatus.supported && tagBattleStatus.compatible && !tagBattleStatus.installed;
  const portaPcStatus = getPortaPcStatus(project);
  const quickActionsStatus = getCGearQuickActionsStatus(project);
  const learnsetStatus = getLearnsetViewerStatus(project);
  const canChooseLearnsetLayout = learnsetStatus.supported;
  const installedLearnsetLayout = learnsetStatus.upperLayout ?? "three-cards";
  let learnsetUpperLayout = pendingLearnsetLayouts.get(project) ?? installedLearnsetLayout;
  const learnsetInstallLabel = () => learnsetStatus.updateAvailable ? "Update" : learnsetStatus.partial ? "Repair"
    : !learnsetStatus.installed ? "Install" : learnsetUpperLayout !== installedLearnsetLayout ? "Apply Layout" : "Reinstall";
  const pokenavStatus = getPokenavStatus(project);
  const nuzlockeStatus = getNuzlockeEncountersStatus(project);
  const summaryStatStatus = getSummaryStatViewerStatus(project);
  const battleHudStatus = getBattleTypeHudStatus(project);
  const typeIconStyles = TYPE_ICON_STYLES.filter(([variant]) => !battleHudStatus.iconVariants || battleHudStatus.iconVariants.includes(variant));
  const typeIconSettings = pendingTypeIcons.get(project) ?? {
    variant: battleHudStatus.iconVariant ?? "letters",
    borderColor: battleHudStatus.borderColor ?? (project.session.baseRom === "BW" ? DEFAULT_BW1_TYPE_ICON_BORDER : DEFAULT_TYPE_ICON_BORDER),
  };
  const moveEffectivenessStatus = getMoveEffectivenessStatus(project);
  const quickPokeBall = getQuickPokeBallStatus(project);
  const moveColors = moveEffectivenessStatus.colors ?? DEFAULT_MOVE_HIGHLIGHT_COLORS;
  const portaPcCanInstall = portaPcStatus.supported && portaPcStatus.compatible
    && (!portaPcStatus.installed || portaPcStatus.updateAvailable);
  const weatherRuntimeStatus = detectBundledOverworldWeatherRuntime(project);
  const weatherRuntimeInstalled = weatherRuntimeStatus === "patched";
  const weatherRuntimeSupported = weatherRuntimeStatus !== "unsupported";
  const pwanRuntimeStatus = getPwanRuntimeStatus(project);
  const pwanRuntimeInstalled = pwanRuntimeStatus.supported && pwanRuntimeStatus.installed;
  const pwanRuntimeCanUninstall = pwanRuntimeInstalled && canUninstallPwanRuntime(project);
  const pwanLegacyInstalled = pwanRuntimeStatus.supported && pwanRuntimeStatus.legacyInstalled;
  const pwanStreaming = pwanRuntimeStatus.supported && Boolean(pwanRuntimeStatus.streaming);
  const pwanUpdateAvailable = pwanRuntimeStatus.supported && Boolean(pwanRuntimeStatus.updateAvailable);
  // Installing always installs the streaming runtime (an update replaces the split PWAN DLLs), so check its hooks.
  const pwanCompatibility = detectAnimStreamsCompatibility(project);
  const pwanCanInstall = pwanRuntimeStatus.supported && pwanCompatibility.compatible;
  const trainerPwanStatus = getTrainerPwanRuntimeStatus(project);
  const trainerPwanCompatibility = ["W2", "B2", "W", "B"].includes(project.session.baseVersion) ? pwanCompatibility : detectTrainerPwanCompatibility(project);
  const trainerPwanInstalled = trainerPwanStatus.supported && trainerPwanStatus.installed;
  const trainerPwanCanInstall = trainerPwanStatus.supported && (trainerPwanCompatibility.compatible || (!project.originalRomBytes && trainerPwanCompatibility.checks.every((check) => check.status === "missing")));
  const trainerPwanCanUninstall = trainerPwanInstalled && canUninstallTrainerPwanRuntime(project);
  const battleLogStatus = getBattleLogInstallStatus(project);
  const battleLogCanInstall = battleLogStatus.supported && battleLogStatus.compatible;
  const battleLogCanUninstall = battleLogStatus.installed && canUninstallBattleLog(project);
  const partyTools = getPartyQuickActionsStatus(project);
  const menuEvolutionStatus = getMenuEvolutionInstallStatus(project);
  const menuEvolutionCanInstall = menuEvolutionStatus.supported
    && menuEvolutionStatus.compatible
    && battleLogStatus.supported && battleLogStatus.compatible;
  const menuEvolutionCanUninstall = menuEvolutionStatus.installed && canUninstallMenuEvolution(project);
  if (status.supported && !project.originalRomBytes && !codeInjectionHydrationProjects.has(project)) {
    void hydrateRomBytesForCodeInjection(project, root, onDirty);
  }
  const battleUiCards = [
    { id: "battle-hud", title: "Type Icons", status: battleHudStatus,
      description: "" },
    { id: "move-effectiveness", title: "Move Effectiveness Preview", status: moveEffectivenessStatus,
      description: "" },
  ].map(card => `
        <section class="code-injection-panel" ${patchVisibility(card.status.supported)}>
          <div class="code-injection-panel__header">
            <div><h2>${card.title}</h2>${card.description ? `<p>${card.description}</p>` : ""}</div>
            ${renderInlineStatus(card.status.legacyCombined ? "Combined Patch Present" : card.status.updateAvailable ? "Update Available" : card.status.installed ? "Installed" : card.status.compatible ? "Ready" : card.status.supported ? "Incompatible" : "Unsupported", { className: "code-injection-status" })}
          </div>
          ${card.id === "move-effectiveness" ? renderMoveEffectivenessPreviews(moveColors) : ""}
          <div class="code-injection-facts">
            ${supportedRomsFact(US_GEN5_REV0)}
            <div><span>Dependency</span><strong>PMC only</strong></div>
          </div>
          ${card.id === "battle-hud" ? `<div class="type-icon-variant-picker">
            <div class="code-injection-facts"><div><span>Graphics profile</span><strong>${battleHudStatus.graphicsProfile === "redux" ? "Redux" : "Original"}</strong></div></div>
            <div class="type-icon-variant-previews" role="group" aria-label="Type icon style">
              ${typeIconStyles.map(([variant, label, alt]) => `<button type="button" class="type-icon-variant-preview ${typeIconSettings.variant === variant ? "is-selected" : ""}" data-type-icon-variant-card="${variant}" aria-pressed="${typeIconSettings.variant === variant}">
                <span class="type-icon-variant-caption">${label}</span>
                <img src="${variant === "solid" ? typeIconSolidPreview : typeIconPreview(variant, typeIconSettings.borderColor)}" alt="${alt}" loading="lazy">
              </button>`).join("")}
            </div>
            <label class="type-icon-border-color" ${typeIconVariantHasBorder(typeIconSettings.variant) ? "" : "hidden"}><span>Border color</span><input id="type-icon-border-color" type="color" value="${escapeHtml(typeIconSettings.borderColor)}" aria-label="Type icon border color"></label>
            <div class="type-icon-battle-previews" role="group" aria-label="Type icons in battle">
              <p>White 2 · Default border</p>
              ${([["singles", "Singles"], ["triples", "Triples"]] as const).map(([format, label]) => `<figure>
                <img data-type-icon-battle-preview="${format}" src="${typeIconBattlePreviews[typeIconSettings.variant][format]}" alt="Type icons beside the HP bars in a ${format} battle" width="256" height="192" loading="lazy" decoding="async">
                <figcaption>${label}</figcaption>
              </figure>`).join("")}
            </div>
          </div>` : ""}
          ${card.id === "move-effectiveness" ? `<div class="code-injection-facts">
            ${moveHighlightOptions.map(([key, label]) => `<label><span>${label}</span>
              <input type="color" data-move-highlight-color="${key}" aria-label="${label} color" value="${escapeHtml(moveColors[key])}">
              <strong data-move-highlight-sample="${key}" style="color:${moveHighlightPreviewColor(moveColors[key])}">${label}</strong>
            </label>`).join("")}
          </div><p class="code-injection-note">Choose colors, then ${card.status.installed ? "reinstall" : "install"} to apply them. Colors are stored with DS color precision. The preview uses current ability/item state, including unrevealed effects.</p>
          <button class="btn -default" type="button" id="reset-move-highlight-colors">Reset colors</button>` : ""}
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-${card.id}-btn" type="button" ${card.status.supported && card.status.compatible ? "" : "disabled"}>${card.status.legacyCombined ? "Replace combined" : card.status.updateAvailable ? "Update" : card.status.installed ? "Reinstall" : "Install"}</button>
            <button class="btn -default" id="uninstall-${card.id}-btn" type="button" ${card.status.canUninstall ? "" : "disabled"} title="Remove the verified standalone patch from the next ROM export.">Uninstall</button>
            <div class="code-injection-note" id="${card.id}-note" aria-live="polite"></div>
          </div>
          ${card.id === "battle-hud" ? `<div class="code-injection-credits" aria-label="Type Icons credits">
            <span>Designed in collaboration with</span>
            <strong>TrustyPeaches</strong>
          </div>` : ""}
        </section>`);
  root.innerHTML = `
    <section class="code-injection-page">
      <aside class="code-injection-sidebar">
        <h1>Code Injection</h1>
        <label class="code-injection-sidebar__filter">
          <input type="checkbox" id="show-unsupported-patches" ${showUnsupported ? "checked" : ""} />
          <span>Show unsupported patches</span>
        </label>
        <section class="code-injection-panel code-injection-sidebar__runtime">
          <div class="code-injection-panel__header">
            <div>
              <h2>PMC Runtime</h2>
              <p>Shared runtime for the patch installers on this page. Required dependencies are installed automatically.</p>
            </div>
            ${renderInlineStatus(status.installed ? "Installed" : "Not Installed", { className: "code-injection-status" })}
          </div>
          <div class="code-injection-facts">
            <div><span>Version</span><strong>${status.installed && status.version ? escapeHtml(status.version) : "—"}</strong></div>
            ${supportedRomsFact(`${US_GEN5} · Italian White 2`)}
            ${fiveBox.enabled ? `<div><span>PC storage</span><strong>5 boxes · 150 slots</strong></div>` : heapExpansion.expanded ? `<div><span>Heap cap</span><strong>${heapExpansion.capKiB} KiB</strong></div>` : ""}
          </div>
          ${memory?renderPmcCapacity(memory,project.session.baseRom==="BW",fiveBox.enabled):""}
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-pmc-btn" type="button" ${status.supported ? "" : "disabled"}>${status.installed ? "Update PMC" : "Install PMC"}</button>
            ${fiveBox.enabled ? "" : `<button class="btn -default" id="expand-pmc-heap-btn" type="button" ${heapExpansion.available ? "" : "disabled"} title="${escapeHtml(heapExpansion.message)}">${heapExpansionLabel}</button>`}
            ${showEffectsHeap ? `<button class="btn -default" id="effects-heap-btn" type="button"
              title="Ability, item and move effect DLLs">${effectsGameHeap ? "Use PMC for Battle Effects" : "Use Game Heap for Battle Effects"}</button>` : ""}
            ${fiveBox.supported ? `<button class="btn -default" id="five-box-pmc-btn" type="button" aria-describedby="five-box-pmc-detail">${fiveBox.enabled ? "Restore 24 PC Boxes" : "Enable Five-Box Mode (+72kb)"}</button>
            <small id="five-box-pmc-detail">${fiveBoxDetail}</small>` : ""}
            <div class="code-injection-note" id="pmc-install-note" aria-live="polite"></div>
          </div>
        </section>
        <section class="code-injection-sidebar__modules">
          <h2>Installed DLLs</h2>
          <p>${status.installed ? "DLLs found under patches/ and lib/." : "Add built patch DLLs. PMC is installed automatically if needed."}</p>
          <div class="code-injection-actions">
            <button class="btn -primary" data-dll-target="patches" type="button" ${status.supported ? "" : "disabled"}>Add Patch DLL</button>
            <button class="btn -default" data-dll-target="lib" type="button" ${status.supported ? "" : "disabled"}>Add Library DLL</button>
            <input id="code-injection-dll-input" type="file" accept=".dll" hidden />
            <div class="code-injection-note" id="dll-install-note" aria-live="polite"></div>
          </div>
          <div class="code-injection-module-list">
            ${
              modules.length === 0
                ? `<div class="code-injection-empty">No DLLs found.</div>`
                : modules
                    .map(
                      (module) => `
                        <div class="code-injection-module">
                          <strong>${escapeHtml(module.path)}</strong>
                          ${moduleMemory(memory, module.path)}
                        </div>
                      `,
                    )
                    .join("")
            }
          </div>
        </section>
      </aside>
      <main class="code-injection-main">
        <p class="code-injection-ai-notice">The patches in this section were researched, developed, and/or ported from existing patches with AI assistance. Artistic assets are sourced from real artists and credited. No image generation models were used. For questions on how specific patches were implemented or how one could recreate features from the patches here without AI assistance (software engineering basics and C++ familiarity is recommended), you can ask in the discord linked on the top right.</p>
        <div class="code-injection-tabs" role="tablist" aria-label="Patch categories">
          ${codeInjectionTabs.map(tab => `<button class="code-injection-tab ${activeTab === tab.id ? "-active" : ""}" type="button" role="tab" id="code-injection-tab-${tab.id}" aria-controls="code-injection-panel-${tab.id}" aria-selected="${activeTab === tab.id}" tabindex="${activeTab === tab.id ? 0 : -1}" data-code-injection-tab="${tab.id}">${tab.label}</button>`).join("")}
        </div>
        <section class="code-injection-tab-panel" id="code-injection-panel-infrastructure" role="tabpanel" aria-labelledby="code-injection-tab-infrastructure" tabindex="0" ${activeTab === "infrastructure" ? "" : "hidden"}>
        <section class="code-injection-panel" ${patchVisibility(pwanRuntimeStatus.supported)}>
          <div class="code-injection-panel__header">
            <div>
              <h2>PWAN GIF Support</h2>
              <p>Allows for importing Pokemon sprite animations as gifs</p>
            </div>
            ${renderInlineStatus(pwanUpdateAvailable ? "Update" : pwanRuntimeInstalled ? "Installed" : pwanLegacyInstalled ? "Upgrade" : pwanCanInstall ? "Ready" : pwanCompatibility.supportedBase ? "Incompatible" : "Unsupported", { className: "code-injection-status" })}
          </div>
          ${pwanUpdateAvailable ? `<p class="code-injection-note">${escapeHtml(pwanRuntimeStatus.message)}</p>` : ""}
          <div class="code-injection-facts">
            ${supportedRomsFact(US_GEN5)}
            <div><span>Runtime</span><strong>${pwanUpdateAvailable && !pwanStreaming ? "PWAN (split)" : "Streaming"}</strong></div>
            <div><span>PMC</span><strong>${status.installed ? "Installed" : "Will Install"}</strong></div>
            <div><span>Compatibility</span><strong>${pwanCompatibility.compatible ? "Passed" : pwanCompatibility.supportedBase ? "Failed" : "Unsupported"}</strong></div>
            <div><span>Hook Checks</span><strong>${pwanCompatibility.passed}/${pwanCompatibility.checks.length}</strong></div>
          </div>
          ${renderPwanCompatibilityDetails(project, pwanCompatibility)}
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-pwan-runtime-btn" type="button" ${pwanCanInstall ? "" : "disabled"}>
              ${pwanUpdateAvailable ? (pwanStreaming ? "Update Streaming Runtime" : "Update to Streaming Runtime") : pwanRuntimeInstalled ? "Reinstall PWAN GIF Support" : pwanLegacyInstalled ? "Upgrade PWAN GIF Support" : "Install PWAN GIF Support"}
            </button>
            <button class="btn -default" id="uninstall-pwan-runtime-btn" type="button" ${pwanRuntimeCanUninstall ? "" : "disabled"}
              title="${pwanRuntimeInstalled && !pwanRuntimeCanUninstall ? "DLLs already built into the loaded ROM cannot be removed yet." : pwanStreaming ? "Remove the animated sprite runtime and its streams; imported animations stay in the project." : "Remove the staged PWAN runtime DLLs."}">
              Uninstall PWAN GIF Support
            </button>
            <div class="code-injection-note" id="pwan-runtime-note" aria-live="polite"></div>
          </div>
        </section>
        <section class="code-injection-panel" ${patchVisibility(trainerPwanStatus.supported)}>
          <div class="code-injection-panel__header">
            <div>
              <h2>Trainer PWAN GIF Support</h2>
              <p>Allows for importing trainer sprite animations as gifs</p>
            </div>
            ${renderInlineStatus(trainerPwanInstalled ? "Installed" : trainerPwanCanInstall ? "Ready" : trainerPwanStatus.supported ? "Incompatible" : "Unsupported", { className: "code-injection-status" })}
          </div>
          <div class="code-injection-facts">
            <div><span>Sprites</span><strong>Front trainers</strong></div>
            <div><span>Runtime</span><strong>${pwanStreaming ? "Shared (streaming)" : "Standalone"}</strong></div>
            <div><span>PMC</span><strong>${status.installed ? "Installed" : "Will Install"}</strong></div>
            ${supportedRomsFact(US_GEN5)}
            <div><span>Hook Checks</span><strong>${trainerPwanCompatibility.passed}/${trainerPwanCompatibility.checks.length}</strong></div>
          </div>
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-trainer-pwan-runtime-btn" type="button" ${trainerPwanCanInstall ? "" : "disabled"}>
              ${trainerPwanInstalled ? "Reinstall Trainer PWAN Support" : "Install Trainer PWAN Support"}
            </button>
            <button class="btn -default" id="uninstall-trainer-pwan-runtime-btn" type="button" ${trainerPwanCanUninstall ? "" : "disabled"}>Uninstall Trainer PWAN Support</button>
            <div class="code-injection-note" id="trainer-pwan-runtime-note" aria-live="polite"></div>
          </div>
        </section>
        <section class="code-injection-panel" ${patchVisibility(weatherRuntimeSupported)}>
          <div class="code-injection-panel__header">
            <div>
              <h2>Overworld Weather Runtime</h2>
              <p>Expands the weather table to 64 entries</p>
            </div>
            ${renderInlineStatus(weatherRuntimeInstalled ? "Installed" : weatherRuntimeSupported ? "Ready" : "Unsupported", { className: "code-injection-status" })}
          </div>
          <div class="code-injection-facts">
            ${supportedRomsFact("US White 2 (IRDO)")}
            <div><span>Custom Slots</span><strong>49 · IDs 15–63</strong></div>
            <div><span>Registry</span><strong>weather/pwth.bin</strong></div>
            <div><span>Generic Resources</span><strong>NCGR · NCLR · NCER · NANR · 2× BTX0</strong></div>
            <div><span>PMC</span><strong>${status.installed ? "Installed" : "Will Install"}</strong></div>
            <div><span>Runtime ABI</span><strong>5 · PWTH v4</strong></div>
          </div>
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-weather-runtime-btn" type="button" ${weatherRuntimeSupported ? "" : "disabled"}>
              ${weatherRuntimeInstalled ? "Reinstall Weather Runtime" : "Install Weather Runtime"}
            </button>
            <div class="code-injection-note" id="weather-runtime-note" aria-live="polite"></div>
          </div>
        </section>
        <section class="code-injection-panel" ${patchVisibility(battleLogStatus.supported)}>
          <div class="code-injection-panel__header">
            <div>
              <h2>Trainer Battle Log</h2>
              <p>Allows for recording of trainer battle history and per-pokemon ko counts. Repurposes save blocks 29-31 (Palpad/Wifi) and edits pokemon struct data. Will break PKHex compatability.</p>
            </div>
            ${renderInlineStatus(battleLogStatus.updateAvailable
                  ? "Update Available"
                  : battleLogStatus.upToDate
                    ? "Installed"
                    : battleLogCanInstall
                      ? "Ready"
                      : battleLogStatus.supported
                        ? "Incompatible"
                        : "Unsupported", { className: "code-injection-status" })}
          </div>
          <div class="code-injection-facts">
            ${supportedRomsFact(US_GEN5)}
            <div><span>Capacity</span><strong>600 battles</strong></div>
            <div><span>Save Blocks</span><strong>29–31</strong></div>
            <div><span>Runtime</span><strong>${battleLogStatus.updateAvailable ? `Update to v${battleLogStatus.bundledRuntimeVersion}` : battleLogStatus.upToDate ? `v${battleLogStatus.bundledRuntimeVersion}` : `Bundled v${battleLogStatus.bundledRuntimeVersion}`}</strong></div>
            <div><span>Save Ownership</span><strong>${battleLogStatus.saveGuardInstalled ? "Active" : "Pending"}</strong></div>
            <div><span>Hook Checks</span><strong>${battleLogStatus.checked ? `${battleLogStatus.passed}/${battleLogStatus.checks.length}` : "On install"}</strong></div>
          </div>
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-battle-log-btn" type="button" ${battleLogCanInstall ? "" : "disabled"}>
              ${battleLogStatus.updateAvailable ? "Update Battle Log" : battleLogStatus.installed ? "Reinstall Battle Log" : "Install Battle Log"}
            </button>
            <button class="btn -default" id="uninstall-battle-log-btn" type="button" ${battleLogCanUninstall ? "" : "disabled"}
              title="${
                battleLogStatus.installed && menuEvolutionStatus.installed
                  ? `Uninstall ${MENU_EVOLUTION_TITLE} first.`
                  : battleLogStatus.installed && !battleLogCanUninstall
                    ? "DLLs already built into the loaded ROM cannot be removed yet."
                    : "Remove the staged battle-log DLLs."
              }">
              Uninstall Battle Log
            </button>
            <div class="code-injection-note" id="battle-log-note" aria-live="polite"></div>
          </div>
        </section>
        <section class="code-injection-panel" ${patchVisibility(itemExpansionStatus.supported)}>
          <div class="code-injection-panel__header">
            <div>
              <h2>Item Expansion</h2>
              <p>Expands item IDs to 1023. Repurposes the ${project.session.baseRom === "BW" ? "Pal Pad, Wi-Fi friend and trade history" : "Pal Pad, Wi-Fi friend and Unity Tower"} data in the save file.</p>
            </div>
            ${renderInlineStatus(!itemExpansionStatus.supported ? "Unsupported" : itemExpansionStatus.installed ? itemExpansionStatus.updateAvailable ? "Update Available" : "Installed" : itemExpansionStatus.compatible ? "Ready" : "Incompatible", { className: "code-injection-status" })}
          </div>
          <div class="code-injection-facts">
            ${supportedRomsFact(US_GEN5)}
            <div><span>Item IDs</span><strong>1–1023</strong></div>
            <div><span>New items named</span><strong>${itemExpansionStatus.installed ? itemExpansionStatus.authoredExtraItems : "—"}</strong></div>
            <div><span>Bag</span><strong>1,023 shared slots</strong></div>
            <div><span>Save format</span><strong>${itemExpansionStatus.installed ? "Expanded" : "Retail"}</strong></div>
          </div>
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-item-expansion-btn" type="button" ${itemExpansionStatus.compatible && (!itemExpansionStatus.installed || itemExpansionStatus.updateAvailable) ? "" : "disabled"}${itemExpansionStatus.compatible || !itemExpansionStatus.message ? "" : ` title="${escapeHtml(itemExpansionStatus.message)}"`}>
              ${itemExpansionStatus.installed ? itemExpansionStatus.updateAvailable ? "Update Item Expansion" : "Item Expansion Installed" : "Install Item Expansion"}
            </button>
            ${!itemExpansionStatus.installed && trainingItemsStatus === "available" ? `
              <label><input type="checkbox" id="include-training-items" ${itemExpansionStatus.compatible ? "" : "disabled"}> Include Training Items</label>
            ` : ""}
            ${itemExpansionStatus.installed || trainingItemsStatus === "update" ? `
              <button class="btn -default" id="install-training-items-btn" type="button" ${trainingItemsStatus === "update" || (itemExpansionStatus.compatible && trainingItemsStatus === "available") ? "" : "disabled"}>
                ${trainingItemsStatus === "installed" ? "Training Items Installed" : trainingItemsStatus === "update" ? "Update Training Items" : "Add Training Items"}
              </button>
            ` : ""}
            <button class="btn -default -remove" id="uninstall-item-expansion-btn" type="button" ${itemExpansionStatus.canUninstall ? "" : "disabled"}>Uninstall Item Expansion</button>
            <div class="code-injection-note" id="item-expansion-note" aria-live="polite"></div>
          </div>
        </section>
        <section class="code-injection-panel" ${patchVisibility(doubleBattleFixStatus !== "unsupported")}>
          <div class="code-injection-panel__header">
            <div>
              <h2>Single-NPC Double Battle Fix</h2>
              <p>Fixes common-script trainers changed from Singles to Doubles. PMC is installed automatically if needed.</p>
            </div>
            ${renderInlineStatus(doubleBattleFixStatus === "patched" ? "Installed" : doubleBattleFixStatus === "unsupported" ? "Unsupported" : "Not Installed", { className: "code-injection-status" })}
          </div>
          ${renderSupportedRoms("US Black, Black 2, and White 2")}
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-double-battle-fix-btn" type="button" ${doubleBattleFixSupported ? "" : "disabled"} title="Install the bundled double battle fix and any missing dependencies.">
              Install Double Battle Fix
            </button>
            ${doubleBattleFixStatus === "patched" ? `<button class="btn -default" id="uninstall-double-battle-fix-btn" type="button" ${canUninstallDoubleBattleFix(project) ? "" : "disabled"}>Uninstall</button>` : ""}
            <div class="code-injection-note" id="double-battle-fix-note" aria-live="polite"></div>
          </div>
          <div class="code-injection-credits" aria-label="Double Battle Fix credits">
            <span>Implementation credits</span>
            <strong>Sunk</strong>
            <strong>Papaya</strong>
          </div>
        </section>
        <section class="code-injection-panel" ${patchVisibility(tagBattleStatus.supported)}>
          <div class="code-injection-panel__header">
            <div>
              <h2>Tag Battle Stabilization</h2>
              <p>Runs one trainer’s AI at a time to reduce script memory use in tag battles with large opposing teams.</p>
            </div>
            ${renderInlineStatus(!tagBattleStatus.supported ? "Unsupported" : !tagBattleStatus.compatible ? "Incompatible" : tagBattleStatus.installed ? "Installed" : "Ready", { className: "code-injection-status" })}
          </div>
          <div class="code-injection-facts">
            ${supportedRomsFact("US Black, White, Black 2, and White 2")}
            <div><span>PMC</span><strong>${status.installed ? "Installed" : "Will Install"}</strong></div>
          </div>
          <p>Set team sizes in the Trainer editor.</p>
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-tag-battle-stabilization-btn" type="button" ${tagBattleCanInstall ? "" : "disabled"}>
              Install Tag Battle Stabilization
            </button>
            <button class="btn -default" id="uninstall-tag-battle-stabilization-btn" type="button" ${tagBattleStatus.canUninstall ? "" : "disabled"}
              title="Remove the verified Tag Battle Stabilization module.">
              Uninstall Tag Battle Stabilization
            </button>
            <div class="code-injection-note" id="tag-battle-stabilization-note" aria-live="polite"></div>
          </div>
        </section>
        <section class="code-injection-panel" ${patchVisibility(rotationBattleAi.supported)}>
          <div class="code-injection-panel__header">
            <div><h2>Rotation Battle AI</h2><p>Scores all three rotation slots against your current front Pokémon.</p></div>
            ${renderInlineStatus(rotationBattleAi.installed ? "Installed" : rotationBattleAi.compatible ? "Ready" : rotationBattleAi.supported ? "Unavailable" : "Unsupported", { className: "code-injection-status" })}
          </div>
          ${renderSupportedRoms(US_GEN5_REV0)}
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-rotation-battle-ai-btn" type="button"
              ${rotationBattleAi.compatible && !rotationBattleAi.installed ? "" : "disabled"}>Install Rotation Battle AI</button>
            ${rotationBattleAi.canUninstall ? '<button class="btn -default" id="uninstall-rotation-battle-ai-btn" type="button">Uninstall</button>' : ""}
            <div class="code-injection-note" id="rotation-battle-ai-note" role="status">${escapeHtml(rotationBattleAi.message)}</div>
          </div>
        </section>
        <section class="code-injection-panel" ${patchVisibility(abilityStorageFix.state !== "unsupported")}>
          <div class="code-injection-panel__header">
            <div><h2>Ability Storage Fix</h2><p>Keeps revealed abilities tied to the Pokémon that showed them.</p></div>
            ${renderInlineStatus({ unsupported: "Unsupported", unavailable: "Unavailable", ready: "Ready", installed: "Installed" }[abilityStorageFix.state], { className: "code-injection-status" })}
          </div>
          ${renderSupportedRoms(US_GEN5_REV0)}
          <div class="code-injection-actions">
            <button class="btn -primary" id="apply-ability-storage-fix-btn" type="button"
              ${abilityStorageFix.state === "ready" ? "" : "disabled"}>Apply Ability Storage Fix</button>
            <div class="code-injection-note" id="ability-storage-fix-note" role="status">${escapeHtml(abilityStorageFix.message ?? "")}</div>
          </div>
        </section>

        <section class="code-injection-panel" ${patchVisibility(formEvolutionStatus !== "unsupported")}>
          <div class="code-injection-panel__header">
            <div>
              <h2>Added-Form Evolution Support</h2>
              <p>Evolution by form: each form evolves by its own evolution record (Galarian Darumaka into Galarian Darmanitan), and an evolution target can be an added form's record. Retail evolves every form as its base form does.</p>
            </div>
            ${renderInlineStatus(formEvolutionInstalled ? "Installed" : formEvolutionStatus === "unsupported" ? "Unsupported" : "Not Installed", { className: "code-injection-status" })}
          </div>
          <div class="code-injection-facts">
            ${supportedRomsFact(US_GEN5)}
            ${formEvolutionStatus === "unsupported" ? "" : `<div><span>Runtime</span><strong>FormEvolution${escapeHtml(project.session.baseVersion)}.dll + FormEvolutionCore${escapeHtml(project.session.baseVersion)}.dll</strong></div>`}
            <div><span>Module Path</span><strong>${formEvolutionInstalled ? "patches/" : "Pending"}</strong></div>
            <div><span>Dependencies</span><strong>PMC (${status.installed ? "installed" : "installed with it"})</strong></div>
          </div>
          <div class="code-injection-note">
            ${
              formEvolutionInstalled
                ? "The bundled form-evolution DLL is active in this project and will be included in the exported ROM."
                : formEvolutionStatus === "unpatched" ? "An earlier FormEvolution DLL is updated. PMC is installed automatically if needed." : ""
            }
          </div>
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-form-evolution-btn" type="button" ${formEvolutionStatus === "unpatched" ? "" : "disabled"}>${formEvolutionInstalled ? "Installed" : "Install Added-Form Evolution Support"}</button>
            <div class="code-injection-note" id="form-evolution-note" aria-live="polite"></div>
          </div>
        </section>
        <section class="code-injection-panel" ${patchVisibility(trainerCustomization !== "unsupported")}>
          <div class="code-injection-panel__header">
            <div>
              <h2>Trainer Customization</h2>
              <p>Edit trainer Pokémon and roster variations in the Trainer editor.</p>
            </div>
            ${renderInlineStatus(({ installed: "Installed", upgrade: "Upgrade available", unsupported: "Unsupported", unknown: "Unavailable", ready: "Ready" })[trainerCustomization], { className: "code-injection-status" })}
          </div>
          ${renderSupportedRoms(US_BW2_REV0)}
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-trainer-natures-btn" type="button" ${trainerCustomization === "ready" || trainerCustomization === "upgrade" ? "" : "disabled"}>
              ${trainerCustomization === "installed" ? "Installed" : trainerCustomization === "upgrade" ? "Upgrade Trainer Customization" : "Install Trainer Customization"}
            </button>
            <div class="code-injection-note" id="trainer-natures-note" aria-live="polite"></div>
          </div>
        </section>
        ${renderCascadePersonalCard(cascadeStatus)}
        </section>
        <section class="code-injection-tab-panel" id="code-injection-panel-graphics" role="tabpanel" aria-labelledby="code-injection-tab-graphics" tabindex="0" ${activeTab === "graphics" ? "" : "hidden"}>
        <section class="code-injection-panel" ${patchVisibility(["B","W","B2","W2"].includes(project.session.baseVersion))}>
          <div class="code-injection-panel__header"><div><h2>Expanded VS Banners</h2><p>Assign individual trainer banners and add custom portraits.</p></div></div>
          ${renderSupportedRoms(US_GEN5_REV0)}
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-vs-banners" type="button" ${vsInstalled(project)?"disabled":""}>${vsInstalled(project)?"Installed":"Install Expanded VS Banners"}</button>
            <div class="code-injection-note" id="vs-banners-note" aria-live="polite"></div>
          </div>
        </section>
        <section class="code-injection-panel" ${patchVisibility(naturePalettesSupported(project))}><div class="code-injection-panel__header"><div><h2>Nature Palettes</h2><p>25 normal/shiny palette pairs per form. Edit in the Pokémon sprite editor.</p></div></div>${renderSupportedRoms(US_BW2_REV0)}${renderNaturePaletteInstaller(project)}</section>
        <section class="code-injection-panel" ${patchVisibility(summaryStatStatus.supported)}>
          <div class="code-injection-panel__header"><div>
            <h2>Summary IV/EV Viewer</h2>
            <p>View IVs and optionally EVs on the summary screen.</p>
          </div>${renderInlineStatus(summaryStatStatus.updateAvailable ? "Update Available" : summaryStatStatus.installed ? "Installed" : summaryStatStatus.compatible ? "Ready" : summaryStatStatus.supported ? "Incompatible" : "Unsupported", { className: "code-injection-status" })}</div>
          ${renderPatchShowcase(project.session.baseVersion === "B2" || project.session.baseVersion === "W2" ? "summaryBw2" : "summary")}
          <div class="code-injection-facts">${supportedRomsFact(US_GEN5_REV0)}<div><span>Version</span><strong>${summaryStatStatus.availableVersion ?? SUMMARY_STAT_VIEWER_VERSION}</strong></div></div>
          ${summaryStatStatus.message ? `<p>${escapeHtml(summaryStatStatus.message)}</p>` : ""}
          <label><input type="checkbox" id="summary-stat-evs" ${summaryStatStatus.options.includeEvs ? "checked" : ""} ${summaryStatStatus.compatible ? "" : "disabled"}> Include EV view</label>
          <div class="code-injection-actions">
            <button class="btn -primary" id="install-summary-stat-btn" type="button" ${summaryStatStatus.compatible ? "" : "disabled"}>${summaryStatStatus.updateAvailable ? "Update Viewer" : summaryStatStatus.installed ? "Apply Settings" : "Install Summary IV/EV Viewer"}</button>
            <button class="btn -default" id="uninstall-summary-stat-btn" type="button" ${summaryStatStatus.canUninstall ? "" : "disabled"}
              title="Remove the verified Summary viewer module.">Uninstall</button>
            <div class="code-injection-note" id="summary-stat-note" aria-live="polite"></div>
          </div>
        </section>
        <section class="code-injection-panel" ${patchVisibility(menuEvolutionStatus.supported)}>
          <div class="code-injection-panel__header">
            <div>
              <h2>${MENU_EVOLUTION_TITLE}</h2>
              <p>Adds EVOLVE and RELEARN party commands, post-battle KO evolution, and immediate KO-threshold moves. Installs or updates the required Trainer Battle Log automatically.</p>
            </div>
            ${renderInlineStatus(menuEvolutionStatus.updateAvailable
                  ? "Update Available"
                  : menuEvolutionStatus.upToDate
                  ? "Installed"
                  : !menuEvolutionStatus.supported
                    ? "Unsupported"
                    : menuEvolutionCanInstall
                        ? "Ready"