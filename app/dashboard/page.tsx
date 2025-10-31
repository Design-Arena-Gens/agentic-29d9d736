'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Droplet,
  Calendar,
  MapPin,
  Award,
  TrendingUp,
  Users,
  Clock,
  Heart,
  Bell,
  Settings,
  LogOut,
  Activity,
  Target,
  Gift,
  Star
} from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const donationHistory = [
    { date: '2025-10-15', location: 'City Hospital', amount: '450ml', type: 'O+', status: 'Completed' },
    { date: '2025-08-20', location: 'Red Cross Center', amount: '450ml', type: 'O+', status: 'Completed' },
    { date: '2025-06-10', location: 'Community Center', amount: '450ml', type: 'O+', status: 'Completed' },
    { date: '2025-04-05', location: 'City Hospital', amount: '450ml', type: 'O+', status: 'Completed' },
  ];

  const upcomingRequests = [
    { id: 1, patient: 'John Doe', bloodType: 'O+', urgency: 'High', location: '5km away', time: '2 hours ago' },
    { id: 2, patient: 'Jane Smith', bloodType: 'O+', urgency: 'Medium', location: '8km away', time: '5 hours ago' },
    { id: 3, patient: 'Mike Johnson', bloodType: 'O-', urgency: 'Low', location: '12km away', time: '1 day ago' },
  ];

  const achievements = [
    { icon: '🏆', name: 'Life Saver', desc: 'Donated 5 times', unlocked: true },
    { icon: '⭐', name: 'Hero', desc: 'Donated 10 times', unlocked: true },
    { icon: '💎', name: 'Legend', desc: 'Donated 15 times', unlocked: false },
    { icon: '👑', name: 'Champion', desc: 'Donated 20 times', unlocked: false },
  ];

  const stats = [
    { label: 'Total Donations', value: '4', icon: Droplet, color: 'bg-red-500', change: '+1 this month' },
    { label: 'Lives Saved', value: '12', icon: Heart, color: 'bg-pink-500', change: '+3 potential' },
    { label: 'Next Eligible', value: '45 days', icon: Clock, color: 'bg-blue-500', change: 'Dec 15, 2025' },
    { label: 'Total Points', value: '1,240', icon: Star, color: 'bg-yellow-500', change: '+250 this month' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Droplet className="text-blood-600 w-8 h-8" />
              <span className="text-2xl font-bold gradient-text">LifeStream</span>
            </Link>
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-2 text-gray-600 hover:text-blood-600 transition"
              >
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 text-gray-600 hover:text-blood-600 transition"
              >
                <Settings className="w-6 h-6" />
              </motion.button>
              <div className="flex items-center space-x-3 pl-4 border-l">
                <div className="w-10 h-10 bg-blood-600 rounded-full flex items-center justify-center text-white font-bold">
                  JD
                </div>
                <div className="hidden md:block">
                  <div className="font-semibold">John Donor</div>
                  <div className="text-sm text-gray-500">O+ Donor</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, <span className="gradient-text">John</span>! 👋
          </h1>
          <p className="text-gray-600 text-lg">Track your donations, impact, and upcoming opportunities</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="card"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-gray-600 mb-2">{stat.label}</div>
              <div className="text-sm text-green-600">{stat.change}</div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-8">
          <div className="border-b px-6">
            <div className="flex space-x-8">
              {['overview', 'history', 'requests', 'achievements'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-2 border-b-2 font-semibold capitalize transition ${
                    activeTab === tab
                      ? 'border-blood-600 text-blood-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Impact Card */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="gradient-bg rounded-xl p-6 text-white"
                  >
                    <h3 className="text-2xl font-bold mb-4">Your Impact</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-white/80">Blood Donated</span>
                        <span className="text-2xl font-bold">1,800 ml</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-white/80">Lives Impacted</span>
                        <span className="text-2xl font-bold">12 people</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-white/80">Donation Streak</span>
                        <span className="text-2xl font-bold">4 months</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-white/20">
                      <div className="text-sm text-white/80 mb-2">Progress to Next Badge</div>
                      <div className="bg-white/20 rounded-full h-3 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '80%' }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="bg-white h-full rounded-full"
                        />
                      </div>
                      <div className="text-sm text-white/80 mt-2">1 more donation to unlock "Legend"</div>
                    </div>
                  </motion.div>

                  {/* Next Donation */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6"
                  >
                    <h3 className="text-2xl font-bold mb-4 text-gray-800">Next Donation</h3>
                    <div className="bg-white rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-gray-600">Eligible Date</span>
                        <span className="font-semibold">Dec 15, 2025</span>
                      </div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-gray-600">Days Remaining</span>
                        <span className="font-semibold text-blood-600">45 days</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Your Blood Type</span>
                        <span className="font-bold text-xl text-blood-600">O+</span>
                      </div>
                    </div>
                    <button className="w-full bg-blood-600 hover:bg-blood-700 text-white font-semibold py-3 rounded-lg transition-all transform hover:scale-105">
                      Schedule Appointment
                    </button>
                    <p className="text-sm text-gray-600 mt-3 text-center">
                      📅 Book in advance to secure your preferred time
                    </p>
                  </motion.div>
                </div>

                {/* Recent Activity */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    {[
                      { icon: '🎉', text: 'You earned the "Hero" badge!', time: '2 days ago', color: 'bg-yellow-100' },
                      { icon: '💉', text: 'Donation completed at City Hospital', time: '3 days ago', color: 'bg-green-100' },
                      { icon: '🏆', text: 'You reached 1000 points milestone', time: '1 week ago', color: 'bg-blue-100' },
                      { icon: '❤️', text: 'Your blood helped save 3 lives', time: '2 weeks ago', color: 'bg-pink-100' },
                    ].map((activity, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`${activity.color} rounded-lg p-4 flex items-center space-x-4`}
                      >
                        <div className="text-3xl">{activity.icon}</div>
                        <div className="flex-1">
                          <div className="font-semibold">{activity.text}</div>
                          <div className="text-sm text-gray-600">{activity.time}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* History Tab */}
            {activeTab === 'history' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold">Donation History</h3>
                  <button className="text-blood-600 hover:text-blood-700 font-semibold">
                    Download Report
                  </button>
                </div>
                <div className="space-y-4">
                  {donationHistory.map((donation, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gray-50 rounded-lg p-5 flex items-center justify-between hover:bg-gray-100 transition"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="bg-blood-100 p-3 rounded-lg">
                          <Droplet className="w-6 h-6 text-blood-600" />
                        </div>
                        <div>
                          <div className="font-semibold text-lg">{donation.location}</div>
                          <div className="text-gray-600 text-sm">{donation.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-8">
                        <div className="text-center">
                          <div className="text-sm text-gray-600">Amount</div>
                          <div className="font-semibold">{donation.amount}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm text-gray-600">Type</div>
                          <div className="font-semibold text-blood-600">{donation.type}</div>
                        </div>
                        <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-semibold">
                          {donation.status}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Requests Tab */}
            {activeTab === 'requests' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold">Nearby Blood Requests</h3>
                  <div className="flex space-x-2">
                    <button className="px-4 py-2 bg-blood-600 text-white rounded-lg font-semibold hover:bg-blood-700 transition">
                      All
                    </button>
                    <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition">
                      Urgent
                    </button>
                  </div>
                </div>
                <div className="space-y-4">
                  {upcomingRequests.map((request, index) => (
                    <motion.div
                      key={request.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white border-2 border-gray-200 rounded-lg p-5 hover:border-blood-600 transition"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`p-4 rounded-lg ${
                            request.urgency === 'High' ? 'bg-red-100' :
                            request.urgency === 'Medium' ? 'bg-yellow-100' : 'bg-green-100'
                          }`}>
                            <Activity className={`w-6 h-6 ${
                              request.urgency === 'High' ? 'text-red-600' :
                              request.urgency === 'Medium' ? 'text-yellow-600' : 'text-green-600'
                            }`} />
                          </div>
                          <div>
                            <div className="font-bold text-lg">{request.patient}</div>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <span className="flex items-center">
                                <MapPin className="w-4 h-4 mr-1" />
                                {request.location}
                              </span>
                              <span className="flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                {request.time}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-center">
                            <div className="text-sm text-gray-600 mb-1">Blood Type</div>
                            <div className="text-2xl font-bold text-blood-600">{request.bloodType}</div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm text-gray-600 mb-1">Urgency</div>
                            <div className={`px-3 py-1 rounded-full font-semibold ${
                              request.urgency === 'High' ? 'bg-red-100 text-red-700' :
                              request.urgency === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-green-100 text-green-700'
                            }`}>
                              {request.urgency}
                            </div>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-blood-600 hover:bg-blood-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                          >
                            Respond
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Achievements Tab */}
            {activeTab === 'achievements' && (
              <div>
                <h3 className="text-2xl font-bold mb-6">Your Achievements</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className={`card text-center ${
                        achievement.unlocked ? 'border-2 border-blood-600' : 'opacity-50'
                      }`}
                    >
                      <div className="text-6xl mb-4">{achievement.icon}</div>
                      <h4 className="font-bold text-lg mb-2">{achievement.name}</h4>
                      <p className="text-gray-600 text-sm mb-4">{achievement.desc}</p>
                      {achievement.unlocked ? (
                        <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold inline-block">
                          Unlocked ✓
                        </div>
                      ) : (
                        <div className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-semibold inline-block">
                          Locked 🔒
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                  <h4 className="text-xl font-bold mb-4">Rewards Store</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { name: 'Coffee Voucher', points: 100, icon: '☕' },
                      { name: 'Movie Ticket', points: 250, icon: '🎬' },
                      { name: 'Dinner Voucher', points: 500, icon: '🍽️' },
                    ].map((reward, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ y: -5 }}
                        className="bg-white rounded-lg p-4 text-center"
                      >
                        <div className="text-4xl mb-2">{reward.icon}</div>
                        <div className="font-semibold mb-2">{reward.name}</div>
                        <div className="text-blood-600 font-bold mb-3">{reward.points} points</div>
                        <button className="w-full bg-blood-600 hover:bg-blood-700 text-white py-2 rounded-lg text-sm font-semibold transition">
                          Redeem
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
