// payments/index.js - Barrel exports cho module payments (Lotus Group)

import PaymentMethodsPage from "./page/PaymentMethodsPage.jsx";
import TransactionsPage from "./page/TransactionsPage.jsx";
import CODPage from "./page/CODPage.jsx";
import RefundsPage from "./page/RefundsPage.jsx";
import ReconciliationPage from "./page/ReconciliationPage.jsx";
import ReportsPage from "./page/ReportsPage.jsx";

// Export named (match App.jsx import)
export {
  PaymentMethodsPage,
  TransactionsPage,
  CODPage,
  RefundsPage,
  ReconciliationPage,
  ReportsPage
};

// Default export (cho lazy loading)
export default {
  PaymentMethodsPage,
  TransactionsPage,
  CODPage,
  RefundsPage,
  ReconciliationPage,
  ReportsPage
};
