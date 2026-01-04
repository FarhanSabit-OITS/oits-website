'use client'

import { useState } from 'react'
import DocumentationSidebar from "@/components/docs/sidebar"
import { Header } from "@/components/site/header"
import Footer from "@/components/site/footer"
import { CheckCircle, Play, Code, Zap, Shield, Users, Copy, Terminal, Globe, Layers, Box, ArrowRight } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function DocumentationPage() {
  const [activeTab, setActiveTab] = useState('overview') // 'overview', 'api', 'features', 'use-cases'

  return (
    <div className="min-h-screen bg-white text-gray-900 flex">
      <Header activePage="/docs" />
      
      {/* Layout Grid: Sidebar (Left) + Content (Right) */}
      <div className="flex h-[calc(100vh-64px)]">
        
        {/* Left Sidebar (Visible on Desktop) */}
        <DocumentationSidebar />

        {/* Right Content Area */}
        <div className="flex-1 h-full overflow-y-auto bg-white">
          {/* Top Toolbar (Mobile Only) */}
          <div className="md:hidden flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="font-bold">Documentation</h2>
            <Button variant="ghost" className="text-gray-600"><Menu className="h-5 w-5" /></Button>
          </div>

          <div className="container mx-auto px-8 py-12 max-w-5xl">
            
            {/* Tab Navigation */}
            <div className="flex space-x-1 mb-8 border-b border-gray-200 overflow-x-auto pb-1">
              <button onClick={() => setActiveTab('overview')} className={cn("pb-2 px-4 text-sm font-medium border-b-2 transition-colors", activeTab === 'overview' ? "border-primer-blue text-primer-blue" : "border-transparent text-gray-500 hover:text-gray-700")}>Overview</button>
              <button onClick={() => setActiveTab('api')} className={cn("pb-2 px-4 text-sm font-medium border-b-2 transition-colors", activeTab === 'api' ? "border-primer-blue text-primer-blue" : "border-transparent text-gray-500 hover:text-gray-700")}>API Reference</button>
              <button onClick={() => setActiveTab('features')} className={cn("pb-2 px-4 text-sm font-medium border-b-2 transition-colors", activeTab === 'features' ? "border-primer-blue text-primer-blue" : "border-transparent text-gray-500 hover:text-gray-700")}>Features</button>
              <button onClick={() => setActiveTab('use-cases')} className={cn("pb-2 px-4 text-sm font-medium border-b-2 transition-colors", activeTab === 'use-cases' ? "border-primer-blue text-primer-blue" : "border-transparent text-gray-500 hover:text-gray-700")}>Use Cases</button>
            </div>

            {/* --- OVERVIEW TAB CONTENT --- */}
            {activeTab === 'overview' && (
              <div className="space-y-12 animate-fade-in">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">Welcome to TechFirm Docs</h3>
                    <p className="text-gray-600 mb-6">This documentation covers the complete software development lifecycle, from authentication to deployment.</p>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-blue-50 rounded-full"><Zap className="w-6 h-6 text-primer-blue" /></div>
                        <div>
                          <h4 className="font-bold text-gray-900">Quick Start</h4>
                          <p className="text-sm text-gray-500">Get your API keys and set up environment variables in under 5 minutes.</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-green-50 rounded-full"><Play className="w-6 h-6 text-primer-green" /></div>
                        <div>
                          <h4 className="font-bold text-gray-900">Tutorials</h4>
                          <p className="text-sm text-gray-500">Step-by-step guides on building your first dashboard.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Module List Snapshot */}
                  <div>
                    <h3 className="text-xl font-bold mb-4 text-gray-900">Available Modules</h3>
                    <div className="space-y-3">
                      {['Authentication', 'Project Management', 'CMS', 'Billing', 'API'].map((mod) => (
                        <div key={mod} className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                          <div className="flex items-center gap-3">
                            <Box className="w-5 h-5 text-gray-500" />
                            <span className="font-semibold text-gray-900">{mod}</span>
                          </div>
                          <ArrowRight className="w-5 h-5 text-gray-400" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">System Status</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-green-50 border border-green-100 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">99.9%</div>
                      <div className="text-sm text-green-700">API Uptime</div>
                    </div>
                    <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-1">v2.4.0</div>
                      <div className="text-sm text-blue-700">Current Version</div>
                    </div>
                    <div className="bg-gray-100 border border-gray-200 p-4 rounded-lg text-center">
                      <div className="text-sm text-gray-500">No Incidents</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- FEATURES TAB CONTENT --- */}
            {activeTab === 'features' && (
              <div className="space-y-8 animate-fade-in">
                {/* Auth Module Deep Dive */}
                <Card>
                  <CardHeader>
                    <CardTitle>Authentication Module</CardTitle>
                    <CardDescription>Secure user management and role-based access control.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <h4 className="font-bold flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-500" /> Features</h4>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      <li><strong>OAuth 2.0 Support:</strong> One-click login with Google, GitHub, and GitLab.</li>
                      <li><strong>Role Management:</strong> Admin, Editor, and Viewer roles with granular permissions.</li>
                      <li><strong>JWT Authentication:</strong> Stateless tokens with configurable expiration.</li>
                      <li><strong>2FA (Two-Factor):</strong> SMS or TOTP support for high-security accounts.</li>
                    </ul>
                    <div className="mt-4">
                      <code className="block bg-black text-green-400 p-3 rounded text-xs font-mono">
                        npm install @techfirm/auth
                      </code>
                    </div>
                  </CardContent>
                </Card>

                {/* Projects Module Deep Dive */}
                <Card>
                  <CardHeader>
                    <CardTitle>Project Management Module</CardTitle>
                    <CardDescription>Full-cycle project tracking and team collaboration tools.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <h4 className="font-bold flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-500" /> Key Features</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 border border-gray-200 rounded bg-gray-50">
                        <h5 className="font-bold mb-2">Kanban Board</h5>
                        <p className="text-sm text-gray-600">Drag-and-drop interface for managing task stages (Backlog, In Progress, Done).</p>
                      </div>
                      <div className="p-4 border border-gray-200 rounded bg-gray-50">
                        <h5 className="font-bold mb-2">Gantt Chart</h5>
                        <p className="text-sm text-gray-600">Visual timeline view with dependencies and critical path highlighting.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

             {/* --- API TAB CONTENT --- */}
             {activeTab === 'api' && (
              <div className="space-y-8 animate-fade-in">
                {/* Tree Visualizer */}
                <Card>
                  <CardHeader>
                    <CardTitle>Project Structure</CardTitle>
                    <CardDescription>Visual representation of the codebase architecture.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-[#1f2428] p-6 rounded-lg font-mono text-sm text-gray-300 leading-relaxed overflow-x-auto">
<pre>{`
/
├── app/
│   ├── (pages)
│   ├── layout.tsx        (Root Layout)
│   ├── page.tsx           (Home / Landing)
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── docs/page.tsx       (This Page)
│   └── ...
├── components/
│   ├── site/               (Shared Site Layouts)
│   │   ├── header.tsx
│   │   └── footer.tsx
│   ├── ui/                 (Shadcn Primitives)
│   └── 3d-card.tsx        (Custom Components)
├── lib/
│   └── utils.ts           (Tailwind Helpers)
└── public/
    └── icons/
`}</pre>
                    </div>
                  </CardContent>
                </Card>

                {/* Endpoints List */}
                <div className="mt-8">
                  <h3 className="text-2xl font-bold mb-6 text-gray-900">API Endpoints</h3>
                  <div className="overflow-hidden rounded-lg border border-gray-200">
                    <table className="min-w-full divide-y divide-gray-200 text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Endpoint</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        <tr className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-mono text-green-600">GET</td>
                          <td className="px-6 py-4 font-medium text-gray-900">/v1/projects</td>
                          <td className="px-6 py-4 text-gray-500">Retrieve all projects for the authenticated user.</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-mono text-blue-600">POST</td>
                          <td className="px-6 py-4 font-medium text-gray-900">/v1/projects</td>
                          <td className="px-6 py-4 text-gray-500">Create a new project with default configurations.</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-mono text-orange-600">DELETE</td>
                          <td className="px-6 py-4 font-medium text-gray-900">/v1/projects/:id</td>
                          <td className="px-6 py-4 text-gray-500">Soft-delete a project (moves to trash).</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
             )}

             {/* --- USE CASES TAB CONTENT --- */}
             {activeTab === 'use-cases' && (
               <div className="space-y-8 animate-fade-in">
                 <div className="bg-gray-900 rounded-xl p-8 text-white">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                          <h3 className="text-2xl font-bold mb-4">Case Study: SaaS Startups</h3>
                          <p className="text-gray-400 mb-6">How TechFirm helped a B2B SaaS startup launch their MVP in 4 weeks.</p>
                          <ul className="space-y-4 text-gray-300">
                            <li className="flex items-start gap-3">
                              <div className="bg-primer-blue w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center font-bold">1</div>
                              <div>
                                <strong>Challenge:</strong> Limited budget and tight timeline.
                              </div>
                            </li>
                            <li className="flex items-start gap-3">
                              <div className="bg-primer-blue w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center font-bold">2</div>
                              <div>
                                <strong>Solution:</strong> Used our pre-built "Authentication" and "Project Management" modules to reduce development time by 40%.
                              </div>
                            </li>
                          </ul>
                        </div>
                        <div className="flex justify-center">
                           <div className="bg-white bg-opacity-10 rounded-lg p-4 flex flex-col items-center">
                                <img src="https://via.placeholder.com/300" alt="Dashboard" className="rounded-lg mb-2" />
                                <span className="font-bold text-gray-900">Outcome:</span>
                                <p className="text-gray-600 text-sm">Launched successfully with 1,000 beta users.</p>
                           </div>
                        </div>
                    </div>
                 </div>
               </div>
             )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}