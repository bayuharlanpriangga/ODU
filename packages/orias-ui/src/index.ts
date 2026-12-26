// ============================================================================
// @bayuharlanpriangga/orias-ui — Official Orias UI Design System
// Single source of truth for components, hooks, design tokens & motion physics.
// Component folder structure mirrors `src/pages/` 1:1 by UI domain.
// ============================================================================

// Global Config & Responsive Sizing Provider
export * from './lib/context/OriasProvider';

// AvatarTag
export * from './components/AvatarTag/OriasAvatar';
export * from './components/AvatarTag/OriasBadge';
export * from './components/AvatarTag/OriasTag';

// Backgrounds
export * from './components/Backgrounds/OriasBackground';

// Bars
export * from './components/Bars/OriasDivider';
export * from './components/Bars/OriasReadingProgressBar';
export * from './components/Bars/OriasScrollBar';
export * from './components/Bars/OriasSlider';

// Buttons
export * from './components/Buttons/OriasButton';
export * from './components/Buttons/OriasCheckbox';
export * from './components/Buttons/OriasInterpretationButton';
export * from './components/Buttons/OriasRadio';
export * from './components/Buttons/OriasToggle';

// Cards
export * from './components/Cards/OriasAccordion';
export * from './components/Cards/OriasArticleCard';
export * from './components/Cards/OriasCard';
export * from './components/Cards/OriasCarousel';
export * from './components/Cards/OriasCodeBlock';
export * from './components/Cards/OriasKanbanBoard';
export * from './components/Cards/OriasMetaphysicsLibraryCard';
export * from './components/Cards/OriasPlaygroundCard';
export * from './components/Cards/OriasProductCard';
export * from './components/Cards/OriasTimeline';

// Cards / Dashboard
export * from './components/Cards/Dashboard/OriasStatCard';
export * from './components/Cards/Dashboard/OriasOverviewCard';
export * from './components/Cards/Dashboard/OriasQuotaCard';
export * from './components/Cards/Dashboard/OriasBreakdownCard';
export * from './components/Cards/Dashboard/OriasTopListCard';
export * from './components/Cards/Dashboard/OriasActivityCard';
export * from './components/Cards/Dashboard/OriasModuleCard';
export * from './components/Cards/Dashboard/OriasChecklistCard';

// Charts
export * from './components/Charts/OriasBarChart';
export * from './components/Charts/OriasDiagramChart';
export * from './components/Charts/OriasBoxPlotChart';
export * from './components/Charts/OriasDonutChart';
export * from './components/Charts/OriasHeatmapChart';
export * from './components/Charts/OriasHistogramChart';
export * from './components/Charts/OriasQQPlotChart';
export * from './components/Charts/OriasScatterChart';
export * from './components/Charts/OriasSparkline';

// DateTime
export * from './components/DateTime/Calendar/OriasCalendar';
export * from './components/DateTime/Calendar/OriasCalendarPicker';
export * from './components/DateTime/Time/OriasTimePicker';

// Dropdown
export * from './components/Dropdown/OriasActionMenu';
export * from './components/Dropdown/OriasContextMenu';
export * from './components/Dropdown/OriasDropDown';

// Effect
export * from './components/Effect/Click/OriasClickEffect';
export * from './components/Effect/Cursor/Trail/OriasCursorTrail';
export * from './components/Effect/Cursor/Skin/OriasCursorSkin';
export * from './components/Effect/Typing/OriasTypingEffect';

// Forms
export * from './components/Forms/OriasInput';
export * from './components/Forms/OriasCombobox';
export * from './components/Forms/OriasFileUpload';
export * from './components/Forms/OriasOtpInput';
export * from './components/Forms/OriasNumberInput';
export * from './components/Forms/Rating/OriasRating';

// Home
export * from './components/Home/OriasHomeLayout';
export * from './components/Home/OriasMagicWand';
export * from './components/Home/OriasPageStage';

// Icons
export * from './components/Icons/UIIcons/OriasBloopIcon';
export * from './components/Icons/UIIcons/OriasIcon';
export * from './components/Icons/HabitTracker/OriasHabitIcon';

// Loading
export * from './components/Loading/OriasLoadingOverlay';
export * from './components/Loading/OriasProgress';
export * from './components/Loading/OriasSkeleton';

// Metaphysics
export * from './components/Metaphysics/modalShared';
export * from './components/Metaphysics/Astrology/Icons/OriasAstrologyIcon';
export * from './components/Metaphysics/Astrology/OriasAstrologyChart';
export * from './components/Metaphysics/Astrology/OriasAstrologySynastryChart';
export * from './components/Metaphysics/Astrology/OriasInterpretationAstrologyModal';
export * from './components/Metaphysics/Astrology/Components/OriasAstrologyProfileBanner';
export * from './components/Metaphysics/Astrology/Components/OriasAstrologyWheelFrame';
export * from './components/Metaphysics/Astrology/Components/OriasAstrologyBigThreeCard';
export * from './components/Metaphysics/Astrology/Components/OriasAstrologyCompositionCard';
export * from './components/Metaphysics/Astrology/Components/OriasAstrologyPlanetsPanel';
export * from './components/Metaphysics/Astrology/Components/OriasAstrologyHousesGrid';
export * from './components/Metaphysics/Astrology/Components/OriasAstrologyAspectsBoard';
export * from './components/Metaphysics/HumanDesign/OriasHumanDesignChart';
export * from './components/Metaphysics/HumanDesign/OriasHumanDesignSynastryChart';
export * from './components/Metaphysics/HumanDesign/OriasInterpretationHumanDesignModal';
export * from './components/Metaphysics/HumanDesign/Components/OriasHumanDesignProfileBanner';
export * from './components/Metaphysics/HumanDesign/Components/OriasHumanDesignBodyGraphFrame';
export * from './components/Metaphysics/HumanDesign/Components/OriasHumanDesignBlueprintCard';
export * from './components/Metaphysics/HumanDesign/Components/OriasHumanDesignVariablesCard';
export * from './components/Metaphysics/HumanDesign/Components/OriasHumanDesignChannelsBoard';
export * from './components/Metaphysics/HumanDesign/Components/OriasHumanDesignGatesPanel';
export * from './components/Metaphysics/Tarot/OriasInterpretationTarotModal';
export * from './components/Metaphysics/Tzolkin/OriasInterpretationTzolkinModal';
export * from './components/Metaphysics/Tzolkin/Components/OriasTzolkinProfileBanner';
export * from './components/Metaphysics/Tzolkin/Components/OriasTzolkinKinCard';
export * from './components/Metaphysics/Tzolkin/Components/OriasTzolkinOracleCard';
export * from './components/Metaphysics/Tzolkin/Components/OriasTzolkinWavespellCard';
export * from './components/Metaphysics/Tzolkin/Components/OriasTzolkinCastleCard';
export * from './components/Metaphysics/Bazi/OriasInterpretationBaziModal';
export * from './components/Metaphysics/Bazi/Components/OriasBaziProfileBanner';
export * from './components/Metaphysics/Bazi/Components/OriasBaziFourPillarsBoard';
export * from './components/Metaphysics/Bazi/Components/OriasBaziWuXingCard';
export * from './components/Metaphysics/Bazi/Components/OriasBaziTenGodsCard';
export * from './components/Metaphysics/Bazi/Components/OriasBaziShenShaPanel';
export * from './components/Metaphysics/Bazi/Components/OriasBaziInteractionsBoard';
export * from './components/Metaphysics/Numerology/OriasInterpretationNumerologyModal';
export * from './components/Metaphysics/Numerology/Components/OriasNumerologyProfileBanner';
export * from './components/Metaphysics/Numerology/Components/OriasNumerologyCoreBoard';
export * from './components/Metaphysics/Numerology/Components/OriasNumerologyCyclesTimeline';
export * from './components/Metaphysics/Numerology/Components/OriasNumerologyNameBlueprint';
export * from './components/Metaphysics/Numerology/Components/OriasNumerologyPlanesCard';
export * from './components/Metaphysics/Numerology/Components/OriasNumerologyHybridCard';
export * from './components/Metaphysics/Numerology/Components/OriasNumerologyResonanceGrid';
export * from './components/Metaphysics/Bazi/OriasBaziArtwork';
export * from './components/Metaphysics/Numerology/OriasNumerologyArtwork';
export * from './components/Metaphysics/Tarot/OriasTarotArtwork';
export * from './components/Metaphysics/Tarot/OriasTarotCard';
export * from './components/Metaphysics/Tzolkin/OriasTzolkinArtwork';
export * from './components/Metaphysics/ZiWei/OriasInterpretationZiWeiModal';
export * from './components/Metaphysics/ZiWei/OriasZiWeiArtwork';
export * from './components/Metaphysics/ZiWei/Components/OriasZiWeiProfileBanner';
export * from './components/Metaphysics/ZiWei/Components/OriasZiWeiMingPanBoard';
export * from './components/Metaphysics/ZiWei/Components/OriasZiWeiDaXianBoard';
export * from './components/Metaphysics/ZiWei/Components/OriasZiWeiSiHuaCard';

// Modals
export * from './components/Modals/OriasAiChatBubble';
export * from './components/Modals/OriasMarkdownContent';
export * from './components/Modals/Atelier/OriasAtelierPanel';
export * from './components/Modals/OriasBottomSheet';
export * from './components/Modals/OriasConfirmDialog';
export * from './components/Modals/OriasDrawer';
export * from './components/Modals/OriasGuideBookModal';
export * from './components/Modals/Interpretation/OriasInterpretationModal';
export * from './components/Modals/OriasLightbox';
export * from './components/Modals/OriasModal';
export * from './components/Modals/OriasPopover';
export * from './components/Modals/OriasQuestModal';
export * from './components/Modals/OriasQuestScrollButton';
export * from './components/Modals/OriasTooltip';

// Motion
export * from './components/Motion/OriasPortalReveal';
export * from './components/Motion/OriasLevitate';
export * from './components/Motion/OriasSpellStagger';
export * from './components/Motion/OriasAlchemicalNumber';
export * from './components/Motion/OriasWhisperText';
export * from './components/Motion/OriasPresence';

// Navigations
export * from './components/Navigations/OriasFloatingHeader';
export * from './components/Navigations/OriasLiveSection';
export * from './components/Navigations/OriasMobileDock';
export * from './components/Navigations/OriasPagination';
export * from './components/Navigations/OriasSearchBar';
export * from './components/Navigations/OriasSideNavigation';
export * from './components/Navigations/OriasSwitchMenu';
export * from './components/Navigations/OriasTreeView';

// Notifications
export * from './components/Notifications/Banner/OriasBanner';
export * from './components/Notifications/Empty/OriasEmptyState';
export * from './components/Notifications/OriasToast';

// SecurityScan
export * from './components/SecurityScan/OriasPinPad';
export * from './components/SecurityScan/OriasScanFrame';

// Skins
export * from './components/Skins/AvatarBorder/OriasAvatarFrame';
export * from './components/Skins/ChatBubble/OriasChatBubbleSkin';
export * from './components/Skins/NameSkin/OriasNameSkin';
export * from './components/Skins/ProfileBanner/OriasProfileBanner';
export * from './components/Skins/ProfileTransition/OriasProfileEffect';

// Table
export * from './components/Table/OriasTable';

// Tabs
export * from './components/Tabs/Magic/OriasMagicTabs';
export * from './components/Tabs/OriasTabs';

// TemplatePages
export * from './components/TemplatePages/OriasDashboardLayout';
export * from './components/TemplatePages/OriasLoginLayout';
export * from './components/TemplatePages/OriasLoginMascots';
export * from './components/TemplatePages/OriasPaymentLayout';
export * from './components/TemplatePages/Personality/OriasPersonalityCloudOrb';
export * from './components/TemplatePages/Personality/OriasPersonalityControls';
export * from './components/TemplatePages/Personality/OriasPersonalityMagicFx';
export * from './components/TemplatePages/Personality/OriasPersonalityRelicTurntable';
export * from './components/TemplatePages/Personality/OriasPersonalityScryingTrail';
export * from './components/TemplatePages/Personality/OriasPersonalityTest';
export * from './components/TemplatePages/OriasSkinShopLayout';
export * from './components/TemplatePages/OriasTopUpLayout';
export * from './components/TemplatePages/Profile/OriasProfileLayout';
export * from './components/TemplatePages/Profile/OriasProfileEcosystemBoard';
export * from './components/TemplatePages/Profile/Ecosystems/HabitTrackerCard';
export * from './components/TemplatePages/Profile/Ecosystems/ProgrammingCard';
export * from './components/TemplatePages/Profile/Ecosystems/AkuntansiCard';
export * from './components/TemplatePages/Profile/Ecosystems/MetafisikaCard';
export * from './components/TemplatePages/Profile/Ecosystems/QuestListSection';

// Timer
export * from './components/Timer/OriasTimer';
export * from './components/Timer/OriasTimerFaces';

// Typology
export * from './components/Typology/MBTI/OriasMbtiArtwork';

// Spinner
export * from './components/Spinner/OriasSpinner';
export * from './components/Spinner/OriasSpinnerStages';

// Design Tokens
export * from './lib/tokens/Colors/color';
export * from './lib/tokens/Effect/motion';
export * from './lib/tokens/Icons/kinetics';
export * from './lib/tokens/Typography/typography';

// Domain Catalogs
export * from './lib/catalogs/Icons/habitTracker';
export * from './lib/catalogs/Icons/uiIcons';
export * from './lib/catalogs/Metaphysics/astrology';
export * from './lib/catalogs/Metaphysics/bazi';
export * from './lib/catalogs/Metaphysics/numerology';
export * from './lib/catalogs/Metaphysics/tarot';
export * from './lib/catalogs/Metaphysics/tzolkin';
export * from './lib/catalogs/Metaphysics/ziWei';
export * from './lib/catalogs/Skins/avatarFrames';
export * from './lib/catalogs/Typology/typology';

// Motion & Rig Physics
export * from './lib/physics/Tabs/tabs';
export * from './lib/physics/Typology/mbtiRig';

// Pure Domain Utilities, Color Contrast & Chart/Calendar/Pagination/Product Math
export * from './lib/utils/Backgrounds/background';
export * from './lib/utils/Bars/scrollbar';
export * from './lib/utils/Bars/slider';
export * from './lib/utils/Cards/article';
export * from './lib/utils/Cards/dashboard';
export * from './lib/utils/Cards/interactive';
export * from './lib/utils/Cards/product';
export * from './lib/utils/Charts/base';
export * from './lib/utils/Charts/stat';
export * from './lib/utils/Metaphysics/astrology';
export * from './lib/utils/Metaphysics/humanDesign';
export * from './lib/utils/Colors/contrast';
export * from './lib/utils/DateTime/calendar';
export * from './lib/utils/DateTime/time';
export * from './lib/utils/Dropdown/dropdownTree';
export * from './lib/utils/Effect/clickEffect';
export * from './lib/utils/Effect/sound';
export * from './lib/utils/Forms/forms';
export * from './lib/utils/Home/scrollReveal';
export * from './lib/utils/Modals/aiChat';
export * from './lib/utils/Modals/aiChatMarkdown';
export * from './lib/utils/Modals/interpretation';
export * from './lib/utils/Modals/questScroll';
export * from './lib/utils/Motion/motionPrimitives';
export * from './lib/utils/Navigations/navigation';
export * from './lib/utils/Navigations/pagination';
export * from './lib/utils/SecurityScan/securityScan';
export * from './lib/utils/Table/table';
export * from './lib/utils/TemplatePages/loginPortal';
export * from './lib/utils/TemplatePages/payment';
export * from './lib/utils/TemplatePages/personalityTest';
export * from './lib/utils/TemplatePages/profileEcosystem';
export * from './lib/utils/TemplatePages/skinShop';
export * from './lib/utils/Timer/timer';
export * from './lib/utils/Typology/mbtiArt';
export * from './lib/utils/Spinner/spinner';
