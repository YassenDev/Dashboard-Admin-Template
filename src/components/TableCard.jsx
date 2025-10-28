import React from 'react'
import { MoreVertical, CheckCircle, XCircle, Clock } from 'lucide-react'

const TableCard = () => {
  const transactions = [
    {
      id: 'ORD-001',
      customer: 'John Smith',
      product: 'Premium Plan',
      amount: '$299',
      status: 'completed',
      date: '2024-01-15'
    },
    {
      id: 'ORD-002',
      customer: 'Emily Johnson',
      product: 'Enterprise',
      amount: '$499',
      status: 'completed',
      date: '2024-01-14'
    },
    {
      id: 'ORD-003',
      customer: 'Michael Brown',
      product: 'Basic Plan',
      amount: '$99',
      status: 'pending',
      date: '2024-01-14'
    },
    {
      id: 'ORD-004',
      customer: 'Sarah Davis',
      product: 'Premium Plan',
      amount: '$299',
      status: 'completed',
      date: '2024-01-13'
    },
    {
      id: 'ORD-005',
      customer: 'Robert Wilson',
      product: 'Enterprise',
      amount: '$499',
      status: 'failed',
      date: '2024-01-12'
    },
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status) => {
    const styles = {
      completed: 'bg-green-100 text-green-700',
      pending: 'bg-yellow-100 text-yellow-700',
      failed: 'bg-red-100 text-red-700'
    }
    return styles[status] || 'bg-gray-100 text-gray-700'
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Recent Transactions</h3>
        <button className="text-sm text-primary-500 hover:text-primary-600">
          View all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Order ID</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Customer</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Product</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Amount</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Date</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600"></th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="py-3 px-4 text-sm text-gray-800 font-medium">{transaction.id}</td>
                <td className="py-3 px-4 text-sm text-gray-600">{transaction.customer}</td>
                <td className="py-3 px-4 text-sm text-gray-600">{transaction.product}</td>
                <td className="py-3 px-4 text-sm text-gray-800 font-semibold">{transaction.amount}</td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(transaction.status)}`}>
                    {getStatusIcon(transaction.status)}
                    {transaction.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">{transaction.date}</td>
                <td className="py-3 px-4">
                  <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical className="w-4 h-4 text-gray-400" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TableCard

