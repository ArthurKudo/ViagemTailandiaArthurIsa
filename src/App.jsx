import { useState } from 'react'
import { BoardingHeader } from './components/layout/BoardingHeader.jsx'
import { TabNav } from './components/layout/TabNav.jsx'
import { Dashboard } from './components/dashboard/Dashboard.jsx'
import { PurchasesTab } from './components/purchases/PurchasesTab.jsx'
import { InstallmentsTab } from './components/installments/InstallmentsTab.jsx'
import { SavingsTab } from './components/savings/SavingsTab.jsx'

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="min-h-screen bg-paper pb-16">
      <div className="mx-auto max-w-4xl px-4 pt-6 sm:px-6 sm:pt-8">
        <BoardingHeader />

        <div className="mt-5 sm:mt-6">
          <TabNav activeTab={activeTab} onChange={setActiveTab} />
        </div>

        <div className="mt-5 sm:mt-6">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'purchases' && <PurchasesTab />}
          {activeTab === 'installments' && <InstallmentsTab />}
          {activeTab === 'savings' && <SavingsTab />}
        </div>
      </div>
    </div>
  )
}
