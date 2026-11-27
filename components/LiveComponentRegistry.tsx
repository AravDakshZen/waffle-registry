import React from "react";
import { renderTokenIcon } from "./TokenIcon";

// Helper for typed lazy components without bundle bloat
const lazyComp = (factory: () => Promise<any>, exportName?: string): React.ComponentType<any> =>
  React.lazy(async () => {
    const m = await factory();
    return { default: (exportName ? m[exportName] : m.default) || m.default || Object.values(m)[0] };
  }) as any;


// Genuine components from repository
const TicketConfirmationCard = lazyComp(() => import("./ticket-confirmation-card"), "TicketConfirmationCard");
const WalletDrawer = lazyComp(() => import("./wallet-drawer"), "WalletDrawer");
const OrderTicket = lazyComp(() => import("./order-ticket"), "OrderTicket");
const LeverageTicket = lazyComp(() => import("./leverage-ticket"), "LeverageTicket");
const QuickTicket = lazyComp(() => import("./quick-ticket"), "QuickTicket");
const SwapTicket = lazyComp(() => import("./swap-ticket"), "SwapTicket");
const CrossChainSwap = lazyComp(() => import("./cross-chain-swap"), "CrossChainSwap");
const SwapConfirm = lazyComp(() => import("./swap-confirm"), "SwapConfirm");
const PaymentCard = lazyComp(() => import("./payment-card"), "PaymentCard");
const ExecutionControls = lazyComp(() => import("./execution-controls"), "ExecutionControls");
const CryptoFiat = lazyComp(() => import("./crypto-fiat"), "CryptoFiat");
const FiatAmount = lazyComp(() => import("./amount"), "FiatAmount");

// Charts
const Candlestick = lazyComp(() => import("./candlestick"), "Candlestick");
const DepthChart = lazyComp(() => import("./depth-chart"), "DepthChart");
const DottedAreaChart = lazyComp(() => import("./dotted-area-chart"), "DottedAreaChart");
const SmaChart = lazyComp(() => import("./sma-chart"), "SmaChart");
const VolumeProfile = lazyComp(() => import("./volume-profile"), "VolumeProfile");
const PriceScrubber = lazyComp(() => import("./price-scrubber"), "PriceScrubber");
const RangeNavigator = lazyComp(() => import("./range-navigator"), "RangeNavigator");
const PriceTargetFan = lazyComp(() => import("./price-target-fan"), "PriceTargetFan");
const HistoricalEps = lazyComp(() => import("./historical-eps"), "HistoricalEps");
const MarketSnapshot = lazyComp(() => import("./market-snapshot"), "MarketSnapshot");
const SimpleChart = lazyComp(() => import("./simple-chart"), "SimpleChart");
const IndexCard = lazyComp(() => import("./index-card"), "IndexCard");
const RadialGauge = lazyComp(() => import("./radial-gauge"), "RadialGauge");
const DonutChart = lazyComp(() => import("./donut-chart"), "DonutChart");
const ReturnsCalendar = lazyComp(() => import("./returns-calendar"), "ReturnsCalendar");
const UptimeBars = lazyComp(() => import("./uptime-bars"), "UptimeBars");
const FlowBars = lazyComp(() => import("./flow-bars"), "FlowBars");
const StackedBars = lazyComp(() => import("./stacked-bars"), "StackedBars");
const SankeyFlow = lazyComp(() => import("./sankey-flow"), "SankeyFlow");
const ScatterPlot = lazyComp(() => import("./scatter-plot"), "ScatterPlot");
const PerformanceChart = lazyComp(() => import("./performance-chart"), "PerformanceChart");

// Tables & Feeds
const OrderBook = lazyComp(() => import("./order-book"), "OrderBook");
const PositionsTable = lazyComp(() => import("./positions-table"), "PositionsTable");
const HoldingsTable = lazyComp(() => import("./holdings-table"), "HoldingsTable");
const TradeJournalTable = lazyComp(() => import("./trade-journal-table"), "TradeJournalTable");
const FillsBlotter = lazyComp(() => import("./fills-blotter"), "FillsBlotter");
const TradeTape = lazyComp(() => import("./trade-tape"), "TradeTape");
const EventFeed = lazyComp(() => import("./event-feed"), "EventFeed");
const ReleaseFeed = lazyComp(() => import("./release-feed"), "ReleaseFeed");
const RequestLog = lazyComp(() => import("./request-log"), "RequestLog");

// Layout & Frames
const BrowserWindow = lazyComp(() => import("./mock-browser-window"), "BrowserWindow");
const MacbookFrame = lazyComp(() => import("./macbook-frame"), "MacbookFrame");
const MacOsDock = lazyComp(() => import("./mac-os-dock"), "MacOsDock");
const InteractiveBentoGallery = lazyComp(() => import("./interactive-bento-gallery"), "InteractiveBentoGallery");
const Sidebar = lazyComp(() => import("./sidebar"), "Sidebar");
const CardStack = lazyComp(() => import("./card-stack"), "CardStack");
const CombRows = lazyComp(() => import("./comb-rows"), "CombRows");
const DialogStack = lazyComp(() => import("./dialog-stack"), "DialogStack");
const Modal = lazyComp(() => import("./modal"), "Modal");
const DateRangePicker = lazyComp(() => import("./date-range-picker"), "DateRangePicker");
const Accordion = lazyComp(() => import("./accordion"), "Accordion");
const AccountDropdown = lazyComp(() => import("./account-dropdown"), "AccountDropdown");
const AlertStack = lazyComp(() => import("./alert-stack"), "AlertStack");
const AvatarStack = lazyComp(() => import("./avatar-stack"), "AvatarStack");
const EmptyState = lazyComp(() => import("./empty-state"), "EmptyState");
const GanttMini = lazyComp(() => import("./gantt-mini"), "GanttMini");
const NewsCard = lazyComp(() => import("./news-card"), "NewsCard");
const OnboardingChecklist = lazyComp(() => import("./onboarding-checklist"), "OnboardingChecklist");
const PreferencesCard = lazyComp(() => import("./preferences-card"), "PreferencesCard");
const ProjectCard = lazyComp(() => import("./project-card"), "ProjectCard");
const ProjectIndex = lazyComp(() => import("./project-index"), "ProjectIndex");
const ScreenShuffle = lazyComp(() => import("./screen-shuffle"), "ScreenShuffle");
const SeriesSpotlight = lazyComp(() => import("./series-spotlight"), "SeriesSpotlight");
const SetupStepper = lazyComp(() => import("./setup-stepper"), "SetupStepper");
const StatTile = lazyComp(() => import("./stat-tile"), "StatTile");
const TapeFlow = lazyComp(() => import("./tape-flow"), "TapeFlow");
const TickerTape = lazyComp(() => import("./ticker-tape"), "TickerTape");
const TotalBalance = lazyComp(() => import("./total-balance"), "TotalBalance");
const AssetsBalanceCard = lazyComp(() => import("./assets-balance-card"), "AssetsBalanceCard");
const BalanceChart = lazyComp(() => import("./balance-chart"), "BalanceChart");
const TopCoins = lazyComp(() => import("./top-coins"), "TopCoins");
const WatchlistStack = lazyComp(() => import("./watchlist-stack"), "WatchlistStack");
const AutomationBuilder = lazyComp(() => import("./automation-builder"), "AutomationBuilder");
const FileTree = lazyComp(() => import("./file-tree"), "FileTree");
const ToolCallCard = lazyComp(() => import("./tool-call-card"), "ToolCallCard");
const VitalsStrip = lazyComp(() => import("./vitals-strip"), "VitalsStrip");

const Inbox = lazyComp(() => import("./inbox"), "Inbox");
const ModelComparison = lazyComp(() => import("./model-comparison"), "ModelComparison");
const NewItemsPill = lazyComp(() => import("./new-items-pill"), "NewItemsPill");
const InlineSliderSet = lazyComp(() => import("./inline-slider"), "InlineSliderSet");
const AgencyHeroSection = lazyComp(() => import("./hero-01"));
const AgentRunTimeline = lazyComp(() => import("./agent-run-timeline"), "AgentRunTimeline");
const AllocationTreemap = lazyComp(() => import("./allocation-treemap"), "AllocationTreemap");
const AmountSlider = lazyComp(() => import("./amount-slider"), "AmountSlider");
const AnalystRadar = lazyComp(() => import("./analyst-radar"), "AnalystRadar");
const ApprovalQuorum = lazyComp(() => import("./approval-quorum"), "ApprovalQuorum");
const BalanceHeader = lazyComp(() => import("./balance-header"), "BalanceHeader");
const CardGrid = lazyComp(() => import("./card-grid"), "CardGrid");
const CardList = lazyComp(() => import("./card-list"), "CardList");
const CutoutCard = lazyComp(() => import("./cutout-card"), "CutoutCard");
const EquityDrawdown = lazyComp(() => import("./equity-drawdown"), "EquityDrawdown");
const GraphComparison = lazyComp(() => import("./graph-comparison"), "GraphComparison");
const HealthGauge = lazyComp(() => import("./health-gauge"), "HealthGauge");
const HeatCalendar = lazyComp(() => import("./heat-calendar"), "HeatCalendar");
const InfoCard = lazyComp(() => import("./info-card"), "InfoCard");
const KanbanBoard = lazyComp(() => import("./kanban-board"), "KanbanBoard");
const KpiCardRow = lazyComp(() => import("./kpi-card-row"), "KpiCardRow");
const LiveFigure = lazyComp(() => import("./live-figure"), "LiveFigure");
const LiveToggle = lazyComp(() => import("./live-toggle"), "LiveToggle");
const MarketHeatmap = lazyComp(() => import("./market-heatmap"), "MarketHeatmap");
const MarketShelf = lazyComp(() => import("./market-shelf"), "MarketShelf");
const MatrixTickerBoard = lazyComp(() => import("./matrix-ticker-board"), "MatrixTickerBoard");
const ModelSelectorDemo = lazyComp(() => import("./model-selector-demo"), "ModelSelectorDemo");
const MorphDisclosure = lazyComp(() => import("./morph-disclosure"), "MorphDisclosure");
const MouseTrailCta = lazyComp(() => import("./mouse-trail-cta"), "MouseTrailCta");
const RatingsRadar = lazyComp(() => import("./ratings-radar"), "RatingsRadar");
const RowAction = lazyComp(() => import("./row-action"), "RowAction");
const SectorsDonut = lazyComp(() => import("./sectors-donut"), "SectorsDonut");
const SegmentedControl = lazyComp(() => import("./segmented-control"), "SegmentedControl");
const SushiConveyorMenuDemo = lazyComp(() => import("./sushi-conveyor-menu"), "SushiConveyorMenuDemo");
const ViewSwitch = lazyComp(() => import("./view-switch"), "ViewSwitch");
const ClothingRailHeroDemo = lazyComp(() => import("./product-rail-gallery"), "ClothingRailHeroDemo");
const MarketWatchlist = lazyComp(() => import("./market-watchlist"), "MarketWatchlist");
const ParallaxComponent = lazyComp(() => import("./parallax-effect"), "ParallaxComponent");

function renderGenuineComponentInner(s: string, isLightMode: boolean): React.ReactNode | null {
  switch (s) {
    // 1. Trading & Swaps
    case "ticket-confirmation-card":
    case "animatedticketconfirmationcard":
    case "animated-ticket-confirmation-card":
    case "confirmation-ticket":
      return <TicketConfirmationCard isLightMode={isLightMode} />;
    case "wallet-drawer":
      return <WalletDrawer renderIcon={renderTokenIcon} />;
    case "order-ticket":
      return <OrderTicket />;
    case "leverage-ticket":
      return <LeverageTicket />;
    case "quick-ticket":
      return <QuickTicket />;
    case "swap-ticket":
      return <SwapTicket renderIcon={renderTokenIcon} />;
    case "cross-chain-swap":
      return <CrossChainSwap renderIcon={renderTokenIcon} />;
    case "swap-confirm":
      return <SwapConfirm renderIcon={renderTokenIcon} />;
    case "payment-card":
      return <PaymentCard renderIcon={renderTokenIcon} />;
    case "execution-controls":
      return <ExecutionControls />;
    case "crypto-fiat":
      return <CryptoFiat />;
    case "amount":
    case "currency-amount":
      return <FiatAmount />;

    // 2. Charts
    case "price-scrubber":
      return <PriceScrubber />;
    case "candlestick":
      return <Candlestick />;
    case "depth-chart":
      return <DepthChart />;
    case "dotted-area-chart":
      return <DottedAreaChart />;
    case "sma-chart":
      return <SmaChart />;
    case "volume-profile":
      return <VolumeProfile />;
    case "range-navigator":
      return <RangeNavigator />;
    case "price-target-fan":
      return <PriceTargetFan />;
    case "historical-eps":
      return <HistoricalEps />;
    case "market-snapshot":
      return <MarketSnapshot />;
    case "simple-chart":
    case "mini-price-chart":
      return <SimpleChart />;
    case "index-card":
      return <IndexCard />;
    case "radial-gauge":
      return <RadialGauge />;
    case "donut-chart":
      return <DonutChart />;
    case "returns-calendar":
      return <ReturnsCalendar />;
    case "uptime-bars":
      return <UptimeBars />;
    case "flow-bars":
      return <FlowBars />;
    case "stacked-bars":
      return <StackedBars />;
    case "sankey-flow":
      return <SankeyFlow />;
    case "scatter-plot":
      return <ScatterPlot />;
    case "performance-chart":
      return <PerformanceChart />;

    // 3. Tables & Feeds
    case "order-book":
      return <OrderBook />;
    case "positions-table":
      return <PositionsTable />;
    case "holdings-table":
      return <HoldingsTable />;
    case "trade-journal-table":
      return <TradeJournalTable />;
    case "fills-blotter":
      return <FillsBlotter />;
    case "trade-tape":
      return <TradeTape />;
    case "event-feed":
      return <EventFeed />;
    case "release-feed":
      return <ReleaseFeed />;
    case "request-log":
      return <RequestLog />;

    // 4. Layout, Frames & System
    case "browser-window":
    case "mock-browser-window":
      return <BrowserWindow />;
    case "macbook-frame":
      return <MacbookFrame />;
    case "mac-os-dock":
    case "macos-dock":
      return <MacOsDock />;
    case "interactive-bento-gallery":
      return <InteractiveBentoGallery />;
    case "sidebar":
      return <Sidebar />;
    case "card-stack":
      return <CardStack />;
    case "comb-rows":
      return <CombRows />;
    case "dialog-stack":
      return <DialogStack />;
    case "modal":
      return <Modal backdrop={false} />;
    case "date-range-picker":
      return <DateRangePicker />;
    case "accordion":
      return <Accordion />;
    case "account-dropdown":
      return <AccountDropdown />;
    case "alert-stack":
      return <AlertStack />;
    case "avatar-stack":
      return <AvatarStack />;
    case "empty-state":
      return <EmptyState />;
    case "gantt-mini":
      return <GanttMini />;
    case "news-card":
      return <NewsCard />;
    case "onboarding-checklist":
      return <OnboardingChecklist />;
    case "preferences-card":
      return <PreferencesCard />;
    case "project-card":
      return <ProjectCard />;
    case "project-index":
      return <ProjectIndex />;
    case "screen-shuffle":
      return <ScreenShuffle />;
    case "series-spotlight":
      return <SeriesSpotlight />;
    case "setup-stepper":
      return <SetupStepper />;
    case "stat-tile":
      return <StatTile />;
    case "tape-flow":
      return <TapeFlow />;
    case "ticker-tape":
      return <TickerTape />;
    case "total-balance":
      return <TotalBalance />;
    case "assets-balance-card":
      return <AssetsBalanceCard />;
    case "balance-chart":
      return <BalanceChart />;
    case "top-coins":
      return <TopCoins />;
    case "watchlist-stack":
      return <WatchlistStack />;
    case "automation-builder":
      return <AutomationBuilder />;
    case "file-tree":
      return <FileTree />;
    case "tool-call-card":
      return <ToolCallCard />;
    case "vitals-strip":
      return <VitalsStrip />;

    // 5. Genuine UI Cards, Data & Badges
    case "inbox":
    case "notification-inbox":
      return <Inbox />;
    case "model-comparison":
      return <ModelComparison />;
    case "new-items-pill":
      return <NewItemsPill />;
    case "inline-slider":
      return <InlineSliderSet />;
    case "hero-01":
    case "agency-hero-section":
      return <AgencyHeroSection />;
    case "agent-run-timeline":
      return <AgentRunTimeline />;
    case "allocation-treemap":
      return <AllocationTreemap />;
    case "amount-slider":
      return <AmountSlider />;
    case "analyst-radar":
      return <AnalystRadar />;
    case "approval-quorum":
      return <ApprovalQuorum />;
    case "balance-header":
      return <BalanceHeader />;
    case "card-grid":
      return <CardGrid />;
    case "card-list":
      return <CardList />;
    case "cutout-card":
      return <CutoutCard />;
    case "equity-drawdown":
      return <EquityDrawdown />;
    case "graph-comparison":
      return <GraphComparison />;
    case "health-gauge":
      return <HealthGauge />;
    case "heat-calendar":
      return <HeatCalendar />;
    case "parallax-effect":
    case "parallax":
    case "parallax-scrolling":
    case "parallaxcomponent":
      return <ParallaxComponent />;
    case "info-card":
      return <InfoCard />;
    case "kanban-board":
      return <KanbanBoard />;
    case "kpi-card-row":
      return <KpiCardRow />;
    case "live-figure":
      return <LiveFigure intent={null}>$128.40</LiveFigure>;
    case "live-toggle":
      return <LiveToggle live={true} onLiveChange={() => {}} />;
    case "market-heatmap":
      return <MarketHeatmap />;
    case "market-shelf":
      return <MarketShelf />;
    case "matrix-ticker-board":
      return <MatrixTickerBoard />;
    case "model-selector":
      return <ModelSelectorDemo />;
    case "morph-disclosure":
      return <MorphDisclosure />;
    case "mouse-trail-cta":
      return <MouseTrailCta />;
    case "ratings-radar":
      return <RatingsRadar />;
    case "row-action":
      return <RowAction done={false} onClick={() => {}} label="Close" />;
    case "sectors-donut":
      return <SectorsDonut />;
    case "segmented-control":
      return <SegmentedControl />;
    case "sushi-conveyor-menu":
    case "sushi-conveyor":
      return <SushiConveyorMenuDemo />;
    case "view-switch":
      return <ViewSwitch />;
    case "bento-gallery":
    case "interactive-bento-gallery":
      return <InteractiveBentoGallery />;
    case "product-rail-gallery":
    case "clothing-rail-hero":
    case "clothing-rail":
      return <ClothingRailHeroDemo />;
    case "market-watchlist":
      return <MarketWatchlist />;

    default:
      return null;
  }
}



export function renderGenuineComponent(slug: string, isLightMode: boolean): React.ReactNode | null {
  const s = slug.toLowerCase().replace(/_/g, "-");
  const el = renderGenuineComponentInner(s, isLightMode);
  if (!el) return null;
  return (
    <React.Suspense fallback={<div className="w-full h-full bg-transparent" />}>
      {el}
    </React.Suspense>
  );
}
