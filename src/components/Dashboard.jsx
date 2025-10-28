import React from 'react'
import { 
  Users, 
  DollarSign, 
  ShoppingBag, 
  TrendingUp,
  Download,
  MoreVertical
} from 'lucide-react'
import StatCard from './StatCard'
import ChartCard from './ChartCard'
import TableCard from './TableCard'
import ActivityCard from './ActivityCard'

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Revenue',
      value: '$45,231',
      change: '+20.1%',
      positive: true,
      icon: DollarSign,
      color: 'bg-blue-500'
    },
    {
      title: 'Subscriptions',
      value: '2,350',
      change: '+180.1%',
      positive: true,
      icon: Users,
      color: 'bg-green-500'
    },
    {
      title: 'Sales',
      value: '12,234',
      change: '+19%',
      positive: true,
      icon: ShoppingBag,
      color: 'bg-orange-500'
    },
    {
      title: 'Active Now',
      value: '573',
      change: '+201',
      positive: true,
      icon: TrendingUp,
      color: 'bg-purple-500'
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back! Here's what's happening.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
          <Download className="w-4 h-4" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Charts and Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart - Takes 2 columns */}
        <div className="lg:col-span-2">
          <ChartCard />
        </div>
        
        {/* Recent Activity - Takes 1 column */}
        <div>
          <ActivityCard />
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div>
        <TableCard />
      </div>
    </div>
  )
}

export default Dashboard

