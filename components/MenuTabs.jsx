'use client';

// components/MenuTabs.jsx
// ─────────────────────────────────────────────────────
// The tab switcher buttons above the menu grid.
//
// PROPS:
//   tabs       → array of { id, label } from business config
//   activeTab  → the id of the currently selected tab
//   onTabChange → function to call when a tab is clicked
//
// WHY THIS IS ITS OWN COMPONENT:
//   Separation of concerns — MenuSection handles the grid,
//   MenuTabs handles just the tab buttons. Each component
//   does one thing and does it well.
//
// HOW ACTIVE STATE WORKS:
//   We compare each tab's id to activeTab.
//   If they match, we add the 'active' class.
//   The CSS in globals.css styles .tab-btn.active differently.
//
//   className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
//   = 'tab-btn active'  (when this tab is selected)
//   = 'tab-btn'         (when this tab is not selected)
// ─────────────────────────────────────────────────────

export default function MenuTabs({ tabs, activeTab, onTabChange }) {
  return (
    <div className="menu-tabs reveal-up">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
