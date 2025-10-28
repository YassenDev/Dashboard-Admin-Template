import React from 'react'
import { TrendingUp } from 'lucide-react'

const ChartCard = () => {
  // Sample chart data - heights representing different values
  const chartData = [
    { label: 'Jan', value: 65, month: 'Jan' },
    { label: 'Feb', value: 78, month: 'Feb' },
    { label: 'Mar', value: 90, month: 'Mar' },
    { label: 'Apr', value: 81, month: 'Apr' },
    { label: 'May', value: 56, month: 'May' },
    { label: 'Jun', value: 89, month: 'Jun' },
    { label: 'Jul', value: 95, month: 'Jul' },
  ]

  const maxValue = Math.max(...chartData.map(d => d.value))

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">Revenue Overview</h3>
          <p className="text-sm text-gray-500">Last 7 months performance</p>
        </div>
        <div className="flex items-center gap-2 text-green-500">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm font-medium">12.5%</span>
        </div>
      </div>

      {/* Chart */}
      <div className="flex items-end justify-between gap-2 h-64">
        {chartData.map((data, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-2">
            <div className="relative w-full h-full flex items-end">
              <div
                className="w-full bg-gradient-to-t from-primary-400 to-primary-500 rounded-t-lg hover:opacity-90 transition-opacity cursor-pointer"
                style={{ height: `${(data.value / maxValue) * 100}%` }}
              />
            </div>
            <p className="text-xs text-gray-500">{data.month}</p>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 flex items-center justify-center gap-6 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary-500"></div>
          <span className="text-sm text-gray-600">Revenue</span>
        </div>
      </div>
    </div>
  )
}

export default ChartCard

