'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Database, Server, Zap, Shield, DollarSign, TrendingUp, Users, Clock, AlertTriangle, CheckCircle, ArrowRight, Play, Pause, RotateCcw, MessageCircle, X } from 'lucide-react'
import { AIAssistant } from '@/components/ai-assistant'

const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6']

const oltpVsOlapData = [
  { feature: 'Primary Purpose', oltp: 'Operational Processing', olap: 'Business Intelligence' },
  { feature: 'Data Structure', oltp: 'Highly Normalized (3NF+)', olap: 'Denormalized (Star/Snowflake)' },
  { feature: 'Query Complexity', oltp: 'Simple CRUD Operations', olap: 'Complex Analytical Queries' },
  { feature: 'Data Volume', oltp: 'GBs to Low TBs', olap: 'TBs to PBs' },
  { feature: 'Response Time', oltp: 'Milliseconds', olap: 'Seconds to Minutes' },
  { feature: 'Concurrent Users', oltp: 'Thousands', olap: 'Tens to Hundreds' },
  { feature: 'Storage Model', oltp: 'Row-based Storage', olap: 'Columnar Storage' },
  { feature: 'Processing Model', oltp: 'Real-time Transactional', olap: 'Batch Analytical' }
]

const provisionedVsServerlessData = [
  { name: 'DC2.Large', provisioned: 0.25, serverless: 0.5 },
  { name: 'DC2.8XLarge', provisioned: 2.0, serverless: 4.0 },
  { name: 'RA3.XLPlus', provisioned: 0.5, serverless: 1.0 },
  { name: 'RA3.4XLarge', provisioned: 2.0, serverless: 4.0 },
  { name: 'RA3.16XLarge', provisioned: 8.0, serverless: 16.0 }
]

const costComparisonData = [
  { hours: 1, provisioned: 2.0, serverless: 5.0 },
  { hours: 8, provisioned: 16.0, serverless: 40.0 },
  { hours: 24, provisioned: 48.0, serverless: 120.0 },
  { hours: 168, provisioned: 336.0, serverless: 840.0 },
  { hours: 720, provisioned: 1440.0, serverless: 3600.0 }
]

const distributionStylesData = [
  { name: 'EVEN', value: 35, description: 'Distributes rows evenly across all nodes' },
  { name: 'KEY', value: 45, description: 'Distributes rows based on a column value' },
  { name: 'ALL', value: 20, description: 'Copies entire table to all nodes' }
]

const redshiftVsRdsData = [
  { feature: 'Primary Architecture', redshift: 'MPP Columnar Warehouse', rds: 'Traditional Relational Database' },
  { feature: 'Optimal Workload', redshift: 'Analytics & BI', rds: 'OLTP Applications' },
  { feature: 'Scalability Model', redshift: 'Horizontal (Massive Parallel)', rds: 'Vertical (Scale-up)' },
  { feature: 'Storage Engine', redshift: 'Columnar Storage', rds: 'Row-based Storage' },
  { feature: 'Query Performance', redshift: 'Optimized for Complex Queries', rds: 'Optimized for Simple Queries' },
  { feature: 'Data Distribution', redshift: 'Distributed Across Nodes', rds: 'Single Instance Storage' },
  { feature: 'Compression', redshift: 'Column-level Compression', rds: 'Row-level Compression' },
  { feature: 'Typical Use Cases', redshift: 'Data Warehousing, Analytics', rds: 'Application Backends, CMS' }
]

export default function AWSRedshiftGuide() {
  const [flowStep, setFlowStep] = useState(0)
  const [isFlowPlaying, setIsFlowPlaying] = useState(false)
  const [activeTab, setActiveTab] = useState('introduction')
  const [aiQuery, setAiQuery] = useState('')
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false)

  const flowSteps = [
    { title: 'Client Connection', description: 'JDBC/ODBC client connects to Redshift endpoint', icon: Users },
    { title: 'Load Balancer', description: 'Distributes connections to leader node', icon: Server },
    { title: 'Leader Node', description: 'Query parsing, optimization, and coordination', icon: Database },
    { title: 'Query Optimizer', description: 'Generates optimal execution plan', icon: Zap },
    { title: 'Compute Nodes', description: 'Parallel query execution across slices', icon: TrendingUp },
    { title: 'Columnar Storage', description: 'Data retrieved from compressed columnar format', icon: Database },
    { title: 'Result Aggregation', description: 'Results collected and returned to client', icon: CheckCircle }
  ]

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isFlowPlaying) {
      interval = setInterval(() => {
        setFlowStep(prev => (prev + 1) % flowSteps.length)
      }, 3000) // Slower for better visibility
    }
    return () => clearInterval(interval)
  }, [isFlowPlaying])

  const handleFlowPlay = () => {
    setIsFlowPlaying(true)
  }

  const handleFlowPause = () => {
    setIsFlowPlaying(false)
  }

  const handleFlowReset = () => {
    setIsFlowPlaying(false)
    setFlowStep(0)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-slate-900 dark:to-indigo-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-bold text-indigo-900 dark:text-indigo-100 mb-4">
              AWS Redshift Ultimate Guide
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Master Amazon's powerful data warehouse service with interactive visualizations and expert insights
            </p>
          </motion.div>
        </div>

        {/* Main Content */}
        <div className="flex gap-6">
          <div className="flex-1">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
              <TabsList className="grid w-full grid-cols-8 lg:w-auto lg:flex">
                <TabsTrigger value="introduction">Intro</TabsTrigger>
                <TabsTrigger value="architecture">Architecture</TabsTrigger>
                <TabsTrigger value="comparison">Comparison</TabsTrigger>
                <TabsTrigger value="optimization">Optimization</TabsTrigger>
                <TabsTrigger value="management">Management</TabsTrigger>
                <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
                <TabsTrigger value="guides">Guides</TabsTrigger>
                <TabsTrigger value="summary">Summary</TabsTrigger>
              </TabsList>

          {/* Introduction Section */}
          <TabsContent value="introduction" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-6 w-6 text-indigo-600" />
                  Enterprise Data Warehousing Fundamentals
                </CardTitle>
                <CardDescription>
                  Understanding the strategic differences between transactional and analytical processing systems
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-semibold text-indigo-700 dark:text-indigo-300">
                      OLTP Systems
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      Online Transaction Processing systems are engineered for high-volume, concurrent transaction processing with sub-second response times. These systems prioritize data integrity and consistency for operational workloads.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">ACID compliance and transactional integrity</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Normalized schema design (3NF+)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Real-time data processing capabilities</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">High concurrency user support</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-semibold text-amber-600 dark:text-amber-300">
                      OLAP Systems
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      Online Analytical Processing systems are optimized for complex queries, data aggregation, and business intelligence. These systems handle large-scale data analysis with batch processing capabilities.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Complex analytical query support</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Denormalized schema design (Star/Snowflake)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Columnar storage for analytics optimization</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Massive parallel processing architecture</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <Separator className="my-8" />
                
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-slate-300 dark:border-slate-600">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800">
                        <th className="border border-slate-300 dark:border-slate-600 p-3 text-left font-semibold">Feature</th>
                        <th className="border border-slate-300 dark:border-slate-600 p-3 text-center font-semibold">OLTP Systems</th>
                        <th className="border border-slate-300 dark:border-slate-600 p-3 text-center font-semibold">OLAP Systems</th>
                      </tr>
                    </thead>
                    <tbody>
                      {oltpVsOlapData.map((item, index) => (
                        <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                          <td className="border border-slate-300 dark:border-slate-600 p-3 font-medium">{item.feature}</td>
                          <td className="border border-slate-300 dark:border-slate-600 p-3 text-center text-sm">{item.oltp}</td>
                          <td className="border border-slate-300 dark:border-slate-600 p-3 text-center text-sm">{item.olap}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Architecture Section */}
          <TabsContent value="architecture" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="h-6 w-6 text-indigo-600" />
                  Redshift Architecture - Interactive Flow
                </CardTitle>
                <CardDescription>
                  Experience how queries flow through Redshift's massively parallel processing architecture
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {/* Flow Controls */}
                  <div className="flex justify-center gap-4">
                    <Button onClick={handleFlowPlay} disabled={isFlowPlaying} className="flex items-center gap-2">
                      <Play className="h-4 w-4" />
                      Start Flow
                    </Button>
                    <Button onClick={handleFlowPause} disabled={!isFlowPlaying} variant="outline" className="flex items-center gap-2">
                      <Pause className="h-4 w-4" />
                      Pause
                    </Button>
                    <Button onClick={handleFlowReset} variant="outline" className="flex items-center gap-2">
                      <RotateCcw className="h-4 w-4" />
                      Reset
                    </Button>
                  </div>

                  {/* Enhanced Architecture Diagram */}
                  <div className="relative">
                    {/* Main Architecture Container */}
                    <div className="bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-indigo-900 dark:to-purple-900 rounded-2xl p-8 border-2 border-slate-200 dark:border-slate-700 shadow-xl">
                      
                      {/* Current Step Indicator */}
                      <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg border border-slate-200 dark:border-slate-600">
                        <div className="text-sm font-bold text-indigo-600 dark:text-indigo-300 mb-1">
                          Step {flowStep + 1} of {flowSteps.length}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                          {flowSteps[flowStep]?.title}
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-1 mt-2">
                          <motion.div 
                            className="bg-indigo-500 h-1 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${((flowStep + 1) / flowSteps.length) * 100}%` }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                      </div>

                      {/* Modern Flow Visualization */}
                      <div className="relative">
                        {/* Flow Path */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-slate-200 dark:bg-slate-600 rounded-full">
                          <motion.div 
                            className="absolute top-0 w-full bg-gradient-to-b from-green-400 via-blue-400 to-purple-400 rounded-full"
                            initial={{ height: 0 }}
                            animate={{ height: `${((flowStep + 1) / flowSteps.length) * 100}%` }}
                            transition={{ duration: 1, ease: "easeInOut" }}
                          />
                        </div>

                        {/* Flow Steps */}
                        <div className="space-y-8">
                          {flowSteps.map((step, index) => (
                            <motion.div
                              key={index}
                              className={`relative flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                              animate={{ 
                                opacity: flowStep >= index ? 1 : 0.3,
                                x: 0,
                                scale: flowStep === index ? 1.05 : 1
                              }}
                              transition={{ duration: 0.5 }}
                            >
                              {/* Step Node */}
                              <div className="flex-1 flex justify-center">
                                <motion.div
                                  className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg border-2 ${
                                    flowStep >= index
                                      ? index === 0 ? 'bg-gradient-to-br from-green-400 to-green-600 border-green-300 text-white' :
                                        index === 1 ? 'bg-gradient-to-br from-blue-400 to-blue-600 border-blue-300 text-white' :
                                        index === 2 ? 'bg-gradient-to-br from-purple-400 to-purple-600 border-purple-300 text-white' :
                                        index === 3 ? 'bg-gradient-to-br from-amber-400 to-amber-600 border-amber-300 text-white' :
                                        index === 4 ? 'bg-gradient-to-br from-red-400 to-red-600 border-red-300 text-white' :
                                        index === 5 ? 'bg-gradient-to-br from-indigo-400 to-indigo-600 border-indigo-300 text-white' :
                                        'bg-gradient-to-br from-emerald-400 to-emerald-600 border-emerald-300 text-white'
                                      : 'bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600'
                                  }`}
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.95 }}
                                >
                                  <step.icon className="h-8 w-8" />
                                </motion.div>
                              </div>

                              {/* Step Content */}
                              <div className="flex-1 max-w-xs">
                                <motion.div
                                  className={`p-4 rounded-xl shadow-md border ${
                                    flowStep >= index
                                      ? 'bg-white dark:bg-slate-800 border-indigo-200 dark:border-indigo-700 shadow-indigo-100 dark:shadow-indigo-900/20'
                                      : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
                                  }`}
                                  initial={{ opacity: 0, y: 20 }}
                                  animate={{ 
                                    opacity: flowStep >= index ? 1 : 0.5,
                                    y: 0
                                  }}
                                  transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 mb-1">
                                    {step.title}
                                  </h4>
                                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {step.description}
                                  </p>
                                  {flowStep === index && (
                                    <motion.div
                                      className="mt-2 flex items-center gap-1"
                                      initial={{ opacity: 0 }}
                                      animate={{ opacity: 1 }}
                                      transition={{ delay: 0.3 }}
                                    >
                                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                      <span className="text-xs text-green-600 dark:text-green-400 font-medium">Active</span>
                                    </motion.div>
                                  )}
                                </motion.div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Interactive Progress Dots */}
                      <div className="flex justify-center mt-8 gap-2">
                        {flowSteps.map((_, index) => (
                          <motion.button
                            key={index}
                            className={`w-3 h-3 rounded-full transition-all ${
                              flowStep === index
                                ? 'bg-indigo-500 scale-125'
                                : flowStep > index
                                ? 'bg-green-500'
                                : 'bg-slate-300 dark:bg-slate-600'
                            }`}
                            onClick={() => setFlowStep(index)}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.8 }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Enhanced Step Description */}
                    <div className="mt-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-xl border border-indigo-200 dark:border-indigo-700 shadow-lg">
                      <div className="text-center">
                        <motion.h4 
                          className="font-bold text-xl text-indigo-700 dark:text-indigo-300 mb-3"
                          key={flowStep}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          {flowSteps[flowStep]?.title}
                        </motion.h4>
                        <motion.p 
                          className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md mx-auto"
                          key={flowStep}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                        >
                          {flowSteps[flowStep]?.description}
                        </motion.p>
                      </div>
                    </div>
                  </div>
                </div>

              </CardContent>
            </Card>
          </TabsContent>
          {/* Comparison Section */}
          <TabsContent value="comparison" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Server className="h-6 w-6 text-indigo-600" />
                    Provisioned vs Serverless
                  </CardTitle>
                  <CardDescription>
                    Compare node types and pricing models
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={provisionedVsServerlessData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="provisioned" fill="#6366f1" name="Provisioned ($/hour)" />
                      <Bar dataKey="serverless" fill="#f59e0b" name="Serverless ($/hour)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-6 w-6 text-amber-600" />
                    Cost Comparison Over Time
                  </CardTitle>
                  <CardDescription>
                    See how costs accumulate with usage
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={costComparisonData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="hours" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="provisioned" stroke="#6366f1" name="Provisioned ($)" />
                      <Line type="monotone" dataKey="serverless" stroke="#f59e0b" name="Serverless ($)" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                  Redshift vs RDS
                </CardTitle>
                <CardDescription>
                  Key differences between data warehouse and relational database
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-slate-300 dark:border-slate-600">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800">
                        <th className="border border-slate-300 dark:border-slate-600 p-3 text-left font-semibold">Feature</th>
                        <th className="border border-slate-300 dark:border-slate-600 p-3 text-center font-semibold">Amazon Redshift</th>
                        <th className="border border-slate-300 dark:border-slate-600 p-3 text-center font-semibold">Amazon RDS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {redshiftVsRdsData.map((item, index) => (
                        <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                          <td className="border border-slate-300 dark:border-slate-600 p-3 font-medium">{item.feature}</td>
                          <td className="border border-slate-300 dark:border-slate-600 p-3 text-center text-sm">{item.redshift}</td>
                          <td className="border border-slate-300 dark:border-slate-600 p-3 text-center text-sm">{item.rds}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Optimization Section */}
          <TabsContent value="optimization" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-6 w-6 text-indigo-600" />
                  Advanced Query Optimization
                </CardTitle>
                <CardDescription>
                  Strategic data distribution for maximum query performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Data Distribution Analysis</h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={distributionStylesData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}%`}
                        >
                          {distributionStylesData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold mb-4">Distribution Strategies</h3>
                    {distributionStylesData.map((style, index) => (
                      <div key={index} className="p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-4 h-4 rounded-full bg-[${COLORS[index]}]`}></div>
                          <h4 className="font-semibold">{style.name}</h4>
                          <Badge variant="outline">{style.value}%</Badge>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{style.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Separator className="my-8" />
                
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                    <CardHeader>
                      <CardTitle className="text-green-700 dark:text-green-300 text-lg">EVEN Distribution</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        Utilizes round-robin distribution to ensure uniform data allocation across all compute nodes. Optimal for scenarios with unpredictable join patterns or when no suitable distribution key is available. Provides balanced workload distribution but may require data redistribution for complex joins.
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                    <CardHeader>
                      <CardTitle className="text-blue-700 dark:text-blue-300 text-lg">KEY Distribution</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        Distributes data based on hash values of specified column(s). Ideal for large fact tables and frequently joined dimension tables. Colocates related data on the same node to minimize data movement during joins, significantly improving query performance for distributed operations.
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
                    <CardHeader>
                      <CardTitle className="text-purple-700 dark:text-purple-300 text-lg">ALL Distribution</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        Replicates entire tables across all compute nodes. Best suited for small, frequently accessed dimension tables. Eliminates data redistribution for joins but increases storage requirements. Optimal for tables under 100MB with high access frequency.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Management Section */}
          <TabsContent value="management" className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="h-fit">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-6 w-6 text-indigo-600" />
                    Enterprise Workload Management
                  </CardTitle>
                  <CardDescription>
                    Advanced resource allocation and concurrency control with real-world applications
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* WLM Overview */}
                    <div className="p-6 rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 border border-indigo-200 dark:border-indigo-700 shadow-sm">
                      <h4 className="text-xl font-bold mb-4 text-indigo-800 dark:text-indigo-200">Workload Management (WLM) Overview</h4>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                        Workload Management is Redshift's sophisticated resource allocation framework that enables precise control over query execution, concurrency limits, and memory distribution. WLM ensures optimal resource utilization while maintaining service level agreements for different workload categories.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="text-center p-4 rounded-lg bg-white/50 dark:bg-slate-800/50">
                          <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">Query Queues</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Workload categorization</div>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-white/50 dark:bg-slate-800/50">
                          <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">Concurrency</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Parallel execution control</div>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-white/50 dark:bg-slate-800/50">
                          <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">Memory</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">Dynamic allocation</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Core WLM Components */}
                    <div className="space-y-6">
                      <h4 className="font-bold text-xl">Core WLM Components</h4>
                      <div className="grid grid-cols-1 gap-6">
                        <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                          <div className="flex items-start gap-4 mb-4">
                            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-sm font-bold text-indigo-600 dark:text-indigo-300">1</span>
                            </div>
                            <div className="flex-1">
                              <h5 className="font-bold text-lg mb-2">Query Queues</h5>
                              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                                Separate and prioritize different workload types such as ETL, reporting, ad-hoc queries, and user access. Each queue can have specific resource allocations and concurrency limits.
                              </p>
                              <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-3">
                                <h6 className="font-semibold text-sm text-indigo-700 dark:text-indigo-300 mb-1">Real-World Example:</h6>
                                <p className="text-xs text-slate-600 dark:text-slate-300">
                                  A retail company uses separate queues for: 
                                  <br/>• <strong>ETL Queue</strong>: Nightly inventory updates (high memory, low concurrency)
                                  <br/>• <strong>Reporting Queue</strong>: Daily sales reports (medium resources, medium concurrency)
                                  <br/>• <strong>Ad-hoc Queue</strong>: Analyst queries (low memory, high concurrency)
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                          <div className="flex items-start gap-4 mb-4">
                            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-sm font-bold text-indigo-600 dark:text-indigo-300">2</span>
                            </div>
                            <div className="flex-1">
                              <h5 className="font-bold text-lg mb-2">Concurrency Limits</h5>
                              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                                Control the number of queries that can execute simultaneously within each queue. Prevents resource contention and ensures predictable performance for critical workloads.
                              </p>
                              <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-3">
                                <h6 className="font-semibold text-sm text-indigo-700 dark:text-indigo-300 mb-1">Real-World Example:</h6>
                                <p className="text-xs text-slate-600 dark:text-slate-300">
                                  A financial services firm sets concurrency limits:
                                  <br/>• <strong>Executive Dashboard</strong>: 2 concurrent queries (priority access)
                                  <br/>• <strong>Risk Analysis</strong>: 5 concurrent queries (critical operations)
                                  <br/>• <strong>General Analytics</strong>: 15 concurrent queries (standard users)
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                          <div className="flex items-start gap-4 mb-4">
                            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-sm font-bold text-indigo-600 dark:text-indigo-300">3</span>
                            </div>
                            <div className="flex-1">
                              <h5 className="font-bold text-lg mb-2">Memory Allocation</h5>
                              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                                Assign memory percentages to different queues based on priority and workload requirements. Dynamic memory management optimizes resource utilization.
                              </p>
                              <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-3">
                                <h6 className="font-semibold text-sm text-indigo-700 dark:text-indigo-300 mb-1">Real-World Example:</h6>
                                <p className="text-xs text-slate-600 dark:text-slate-300">
                                  An e-commerce platform allocates memory:
                                  <br/>• <strong>ML Training Queue</strong>: 60% of memory (model training)
                                  <br/>• <strong>Customer Analytics</strong>: 25% of memory (reporting)
                                  <br/>• <strong>Support Queries</strong>: 15% of memory (customer service)
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-6 w-6 text-green-600" />
                    Security Features
                  </CardTitle>
                  <CardDescription>
                    Comprehensive security for your data warehouse
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                      <h4 className="font-semibold mb-2 text-green-700 dark:text-green-300">Encryption</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        Like putting your data in a vault. Redshift encrypts data both at rest and in transit using industry-standard AES-256 encryption.
                      </p>
                    </div>
                    
                    <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                      <h4 className="font-semibold mb-2 text-blue-700 dark:text-blue-300">Column-Level Security</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        Like having different keys for different rooms. Control who can see specific columns based on their role and permissions.
                      </p>
                    </div>
                    
                    <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
                      <h4 className="font-semibold mb-2 text-purple-700 dark:text-purple-300">Row-Level Security</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        Like personalized filters. Users only see the rows they're authorized to access, automatically filtered based on their identity.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Monitoring Section */}
          <TabsContent value="monitoring" className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                    Performance Monitoring
                  </CardTitle>
                  <CardDescription>
                    Comprehensive monitoring strategies for Redshift clusters
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="p-6 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 border border-green-200 dark:border-green-700 shadow-sm">
                      <h4 className="text-xl font-bold mb-4 text-green-800 dark:text-green-200">Monitoring Overview</h4>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                        Effective monitoring is crucial for maintaining optimal Redshift performance, identifying bottlenecks, and ensuring cost efficiency. Redshift provides multiple monitoring tools and metrics to track cluster health and query performance.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="text-center p-3 rounded-lg bg-white/50 dark:bg-slate-800/50">
                          <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">CloudWatch</div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">Metrics & Alarms</div>
                        </div>
                        <div className="text-center p-3 rounded-lg bg-white/50 dark:bg-slate-800/50">
                          <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">System Tables</div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">Query Performance</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-bold text-lg">Key Monitoring Metrics</h4>
                      <div className="grid grid-cols-1 gap-4">
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-bold text-green-600 dark:text-green-300">1</span>
                            </div>
                            <div>
                              <h5 className="font-semibold mb-2">CPU Utilization</h5>
                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-2">
                                Monitor CPU usage across all nodes to identify resource contention and optimize workload distribution.
                              </p>
                              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-2">
                                <p className="text-xs text-slate-600 dark:text-slate-300">
                                  <strong>Optimal Range:</strong> 70-85% utilization
                                  <br/><strong>Alert Threshold:</strong> &gt;90% for sustained periods
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-bold text-green-600 dark:text-green-300">2</span>
                            </div>
                            <div>
                              <h5 className="font-semibold mb-2">Memory Usage</h5>
                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-2">
                                Track memory allocation and usage patterns to prevent memory-related performance issues.
                              </p>
                              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-2">
                                <p className="text-xs text-slate-600 dark:text-slate-300">
                                  <strong>Monitor:</strong> Query memory usage, WLM queue memory
                                  <br/><strong>Key Metric:</strong> Memory usage per query vs. allocated
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-bold text-green-600 dark:text-green-300">3</span>
                            </div>
                            <div>
                              <h5 className="font-semibold mb-2">Query Performance</h5>
                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-2">
                                Analyze query execution times, resource consumption, and identify performance bottlenecks.
                              </p>
                              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-2">
                                <p className="text-xs text-slate-600 dark:text-slate-300">
                                  <strong>Track:</strong> Long-running queries, high-resource queries
                                  <br/><strong>System Views:</strong> STL_QUERY, SVL_QUERY_METRICS
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-6 w-6 text-amber-600" />
                    Monitoring Tools & Techniques
                  </CardTitle>
                  <CardDescription>
                    Essential tools and methods for effective Redshift monitoring
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h4 className="font-bold text-lg">AWS CloudWatch Integration</h4>
                      <div className="space-y-3">
                        <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                          <h5 className="font-semibold text-sm text-amber-700 dark:text-amber-300 mb-2">Key Metrics</h5>
                          <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                            <li>• CPUUtilization - Percentage of CPU capacity used</li>
                            <li>• DatabaseConnections - Number of connections to cluster</li>
                            <li>• QueryDuration - Average query execution time</li>
                            <li>• ReadIOPS - Read operations per second</li>
                            <li>• WriteIOPS - Write operations per second</li>
                          </ul>
                        </div>
                        
                        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                          <h5 className="font-semibold text-sm text-blue-700 dark:text-blue-300 mb-2">Alarms & Notifications</h5>
                          <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                            <li>• High CPU utilization alerts</li>
                            <li>• Storage capacity warnings</li>
                            <li>• Long-running query notifications</li>
                            <li>• Connection limit exceeded alerts</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-bold text-lg">Redshift System Tables</h4>
                      <div className="space-y-3">
                        <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
                          <h5 className="font-semibold text-sm text-purple-700 dark:text-purple-300 mb-2">Query Performance Tables</h5>
                          <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                            <li>• <strong>STL_QUERY</strong> - Query execution history</li>
                            <li>• <strong>STL_WLM_QUERY</strong> - WLM queue performance</li>
                            <li>• <strong>SVL_QUERY_METRICS</strong> - Detailed query metrics</li>
                            <li>• <strong>STL_EXPLAIN</strong> - Query execution plans</li>
                          </ul>
                        </div>
                        
                        <div className="p-4 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800">
                          <h5 className="font-semibold text-sm text-indigo-700 dark:text-indigo-300 mb-2">System Health Tables</h5>
                          <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                            <li>• <strong>STL_SYSTEM_EVENTS</strong> - System event logs</li>
                            <li>• <strong>STL_NODE_EVENTS</strong> - Node-level events</li>
                            <li>• <strong>SVL_DISK_USAGE</strong> - Disk space usage</li>
                            <li>• <strong>STL_CONNECTION_LOG</strong> - Connection history</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-bold text-lg">Best Practices</h4>
                      <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                        <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2">
                          <li className="flex items-start gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500 flex-shrink-0 mt-0.5" />
                            <span>Set up automated dashboards for real-time monitoring</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500 flex-shrink-0 mt-0.5" />
                            <span>Establish baseline performance metrics for comparison</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500 flex-shrink-0 mt-0.5" />
                            <span>Implement proactive alerting for critical thresholds</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500 flex-shrink-0 mt-0.5" />
                            <span>Regularly review and optimize based on monitoring data</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-blue-600" />
                    AWS Monitoring Setup Guide
                  </CardTitle>
                  <CardDescription>
                    Step-by-step instructions for setting up AWS monitoring for Redshift
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                      <h4 className="font-semibold text-sm text-blue-700 dark:text-blue-300 mb-2">CloudWatch Monitoring Setup</h4>
                      <div className="space-y-3">
                        {[
                          { step: 1, title: 'Enable Enhanced Monitoring', desc: 'Navigate to Redshift console → Cluster → Monitoring tab' },
                          { step: 2, title: 'Configure Metrics', desc: 'Enable CPU, memory, storage, and network metrics collection' },
                          { step: 3, title: 'Set Up CloudWatch Alarms', desc: 'Create alarms for CPU utilization, storage usage, and query performance' },
                          { step: 4, title: 'Create Dashboards', desc: 'Build custom CloudWatch dashboards for real-time monitoring' },
                          { step: 5, title: 'Configure Notifications', desc: 'Set up SNS notifications for critical alerts' }
                        ].map((item, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-bold text-blue-600 dark:text-blue-300">{item.step}</span>
                            </div>
                            <div>
                              <h5 className="font-medium text-sm">{item.title}</h5>
                              <p className="text-xs text-slate-600 dark:text-slate-300">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                      <h4 className="font-semibold text-sm text-green-700 dark:text-green-300 mb-2">CloudWatch Logs Integration</h4>
                      <div className="space-y-3">
                        {[
                          { step: 1, title: 'Enable Logging', desc: 'Turn on database connection and user activity logging' },
                          { step: 2, title: 'Configure Log Exports', desc: 'Export logs to CloudWatch Logs for centralized analysis' },
                          { step: 3, title: 'Set Up Log Insights', desc: 'Create CloudWatch Logs Insights queries for log analysis' },
                          { step: 4, title: 'Configure Retention', desc: 'Set appropriate log retention policies for compliance' }
                        ].map((item, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-bold text-green-600 dark:text-green-300">{item.step}</span>
                            </div>
                            <div>
                              <h5 className="font-medium text-sm">{item.title}</h5>
                              <p className="text-xs text-slate-600 dark:text-slate-300">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
                      <h4 className="font-semibold text-sm text-purple-700 dark:text-purple-300 mb-2">Advanced AWS Monitoring Setup</h4>
                      <div className="space-y-3">
                        {[
                          { step: 1, title: 'Enable Performance Insights', desc: 'Navigate to Redshift console → Cluster → Performance Insights tab → Enable' },
                          { step: 2, title: 'Configure AWS Systems Manager', desc: 'Set up Systems Manager for automated monitoring and maintenance tasks' },
                          { step: 3, title: 'Set Up AWS Config', desc: 'Enable AWS Config rules for Redshift compliance monitoring' },
                          { step: 4, title: 'Configure AWS Trusted Advisor', desc: 'Enable Trusted Advisor for cost optimization and performance recommendations' },
                          { step: 5, title: 'Set Up AWS Health Dashboard', desc: 'Configure AWS Health for service alerts and operational issues' },
                          { step: 6, title: 'Enable AWS Security Hub', desc: 'Integrate with Security Hub for centralized security monitoring' },
                          { step: 7, title: 'Configure AWS CloudTrail', desc: 'Set up CloudTrail for API activity logging and auditing' },
                          { step: 8, title: 'Set Up AWS X-Ray', desc: 'Enable X-Ray for application performance monitoring and tracing' }
                        ].map((item, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-bold text-purple-600 dark:text-purple-300">{item.step}</span>
                            </div>
                            <div>
                              <h5 className="font-medium text-sm">{item.title}</h5>
                              <p className="text-xs text-slate-600 dark:text-slate-300">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                      <h4 className="font-semibold text-sm text-amber-700 dark:text-amber-300 mb-2">Query Monitoring Setup</h4>
                      <div className="space-y-3">
                        {[
                          { step: 1, title: 'Enable Query Logging', desc: 'SET enable_user_activity_logging = true; ALTER DATABASE your_db SET query_logging = true;' },
                          { step: 2, title: 'Configure WLM Queues', desc: 'Create Workload Management queues with monitoring thresholds and concurrency limits' },
                          { step: 3, title: 'Set Up Query Monitoring Rules', desc: 'CREATE QUERY MONITORING RULE long_query_rule WITH ACTION TO abort' },
                          { step: 4, title: 'Configure System Table Access', desc: 'Grant access to STL_QUERY, SVL_QUERY_METRICS, and STL_WLM_QUERY tables' },
                          { step: 5, title: 'Set Up Query Performance Dashboards', desc: 'Create CloudWatch dashboards with query duration, execution count, and error rate metrics' },
                          { step: 6, title: 'Configure Query Alerts', desc: 'Set up CloudWatch alarms for long-running queries, high memory usage, and query timeouts' },
                          { step: 7, title: 'Enable Query Analysis', desc: 'Use Redshift Query Analyzer to identify performance bottlenecks and optimization opportunities' },
                          { step: 8, title: 'Set Up Automated Reporting', desc: 'Create scheduled queries to generate daily/weekly performance reports and email notifications' }
                        ].map((item, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-amber-100 dark:bg-amber-900 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-bold text-amber-600 dark:text-amber-300">{item.step}</span>
                            </div>
                            <div>
                              <h5 className="font-medium text-sm">{item.title}</h5>
                              <p className="text-xs text-slate-600 dark:text-slate-300">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Guides Section */}
          <TabsContent value="guides" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Server className="h-6 w-6 text-indigo-600" />
                    Creating a Provisioned Cluster
                  </CardTitle>
                  <CardDescription>
                    Step-by-step guide to setting up a traditional Redshift cluster
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { step: 1, title: 'Sign in to AWS Console', desc: 'Navigate to the Redshift service' },
                      { step: 2, title: 'Choose Provisioned Cluster', desc: 'Select "Provisioned" as the cluster type' },
                      { step: 3, title: 'Configure Cluster', desc: 'Set node type, number of nodes, and identifiers' },
                      { step: 4, title: 'Database Configuration', desc: 'Set database name, port, and master user credentials' },
                      { step: 5, title: 'Network Settings', desc: 'Configure VPC, security groups, and subnet groups' },
                      { step: 6, title: 'Additional Settings', desc: 'Configure encryption, backup, and maintenance' },
                      { step: 7, title: 'Review and Create', desc: 'Verify settings and launch the cluster' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold">{item.step}</span>
                        </div>
                        <div>
                          <h5 className="font-medium">{item.title}</h5>
                          <p className="text-sm text-slate-500">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-6 w-6 text-amber-600" />
                    Creating a Serverless Cluster
                  </CardTitle>
                  <CardDescription>
                    Step-by-step guide to setting up a serverless Redshift endpoint
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { step: 1, title: 'Sign in to AWS Console', desc: 'Navigate to the Redshift service' },
                      { step: 2, title: 'Choose Serverless', desc: 'Select "Serverless" as the endpoint type' },
                      { step: 3, title: 'Namespace Configuration', desc: 'Set namespace name and database name' },
                      { step: 4, title: 'Admin Credentials', desc: 'Configure admin user and password' },
                      { step: 5, title: 'Permissions', desc: 'Set IAM roles for data access' },
                      { step: 6, title: 'Network Settings', desc: 'Configure VPC and security groups' },
                      { step: 7, title: 'Create Endpoint', desc: 'Review and create the serverless endpoint' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-amber-100 dark:bg-amber-900 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold">{item.step}</span>
                        </div>
                        <div>
                          <h5 className="font-medium">{item.title}</h5>
                          <p className="text-sm text-slate-500">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                  Limitations and Trade-offs
                </CardTitle>
                <CardDescription>
                  Important considerations when using Redshift
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-red-600 dark:text-red-400">Provisioned Cluster Limitations</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                        <span>Fixed capacity requires manual scaling</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                        <span>Pay for compute even during idle periods</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                        <span>Longer cluster creation and resize times</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                        <span>Requires capacity planning expertise</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-amber-600 dark:text-amber-400">Serverless Limitations</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                        <span>Higher cost per hour compared to provisioned</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                        <span>Limited node type options</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                        <span>Less control over underlying infrastructure</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                        <span>Cold start delays for infrequent queries</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Summary Section */}
          <TabsContent value="summary" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  Key Takeaways
                </CardTitle>
                <CardDescription>
                  Essential points to remember about AWS Redshift
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="p-6 rounded-lg bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20">
                    <h3 className="text-lg font-semibold text-indigo-700 dark:text-indigo-300 mb-3">
                      Choose the Right Model
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Use Provisioned for predictable, steady workloads. Choose Serverless for variable or intermittent usage patterns.
                    </p>
                  </div>
                  
                  <div className="p-6 rounded-lg bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20">
                    <h3 className="text-lg font-semibold text-amber-700 dark:text-amber-300 mb-3">
                      Optimize Distribution
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Select the right distribution style (EVEN, KEY, ALL) based on your data access patterns and join strategies.
                    </p>
                  </div>
                  
                  <div className="p-6 rounded-lg bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
                    <h3 className="text-lg font-semibold text-green-700 dark:text-green-300 mb-3">
                      Implement WLM
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Configure Workload Management to prioritize critical queries and ensure fair resource allocation.
                    </p>
                  </div>
                  
                  <div className="p-6 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
                    <h3 className="text-lg font-semibold text-purple-700 dark:text-purple-300 mb-3">
                      Security First
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Leverage encryption, column-level security, and row-level security to protect sensitive data.
                    </p>
                  </div>
                  
                  <div className="p-6 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
                    <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-300 mb-3">
                      Monitor Performance
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Use system tables and CloudWatch to monitor query performance and identify optimization opportunities.
                    </p>
                  </div>
                  
                  <div className="p-6 rounded-lg bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20">
                    <h3 className="text-lg font-semibold text-red-700 dark:text-red-300 mb-3">
                      Plan for Growth
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Design your schema and distribution strategies with future data growth and query complexity in mind.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
            </Tabs>
          </div>
          </div>

      {/* Floating AI Assistant Button */}
      <Button
        onClick={() => setIsAIAssistantOpen(true)}
        className="fixed bottom-6 right-6 z-50 rounded-full w-14 h-14 p-0 shadow-lg bg-indigo-600 hover:bg-indigo-700"
        size="lg"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      {/* AI Assistant Dialog */}
      <Dialog open={isAIAssistantOpen} onOpenChange={setIsAIAssistantOpen}>
        <DialogContent className="max-w-2xl h-[80vh] max-h-[600px] p-0 flex flex-col">
          <DialogHeader className="p-4 pb-0">
            <DialogTitle className="sr-only">AI Assistant</DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-hidden">
            <AIAssistant />
          </div>
        </DialogContent>
      </Dialog>
      </div>
    </div>
  )
}