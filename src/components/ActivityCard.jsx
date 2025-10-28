import React from 'react'
import { UserPlus, ShoppingBag, CreditCard, Upload } from 'lucide-react'

const ActivityCard = () => {
  const activities = [
    {
      icon: UserPlus,
      title: 'New User Registered',
      description: 'John Smith joined the platform',
      time: '5 minutes ago',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: ShoppingBag,
      title: 'New Order',
      description: 'Order #1234 has been placed',
      time: '15 minutes ago',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: CreditCard,
      title: 'Payment Received',
      description: '$299 payment processed',
      time: '1 hour ago',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: Upload,
      title: 'Report Generated',
      description: 'Monthly report exported',
      time: '2 hours ago',
      color: 'bg-orange-100 text-orange-600'
    },
  ]

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">Recent Activity</h3>
      
      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = activity.icon
          return (
            <div key={index} className="flex gap-3 pb-4 last:pb-0 border-b last:border-0 border-gray-100">
              <div className={`${activity.color} p-2 rounded-lg`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{activity.title}</p>
                <p className="text-xs text-gray-500">{activity.description}</p>
                <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
              </div>
            </div>
          )
        })}
      </div>

      <button className="w-full mt-4 px-4 py-2 text-sm text-primary-500 hover:bg-gray-50 rounded-lg transition-colors">
        View all activities
      </button>
    </div>
  )
}

export default ActivityCard

