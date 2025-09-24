import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Settings, 
  MessageSquare, 
  Users, 
  Send, 
  Bot, 
  Shield, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Plus,
  Trash2,
  Edit3
} from 'lucide-react';

interface ControlDashboardProps {
  userTier?: string;
  tokenBalance?: number;
}

const ControlDashboard = ({ 
  userTier = 'professional',
  tokenBalance = 85 
}: ControlDashboardProps) => {
  const [accounts, setAccounts] = useState([
    { id: 1, name: 'Main Account', status: 'active', serverId: '123456789', channelId: '987654321' },
    { id: 2, name: 'Alt Account', status: 'inactive', serverId: '', channelId: '' }
  ]);
  
  const [selectedAccount, setSelectedAccount] = useState(accounts[0]);
  const [vouchMessage, setVouchMessage] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [serverId, setServerId] = useState(selectedAccount.serverId);
  const [channelId, setChannelId] = useState(selectedAccount.channelId);
  const [isProcessing, setIsProcessing] = useState(false);

  const tierInfo = {
    starter: { name: 'Starter', color: '#00FFC2', maxAccounts: 1 },
    trusted: { name: 'Trusted', color: '#FF2D9C', maxAccounts: 2 },
    professional: { name: 'Professional', color: '#FF7A00', maxAccounts: 3 },
    elite: { name: 'Elite', color: '#00FFC2', maxAccounts: 5 },
    custom: { name: 'Custom', color: '#9D4EDD', maxAccounts: 10 }
  };

  const currentTier = tierInfo[userTier as keyof typeof tierInfo];

  const vouchTemplates = [
    "Excellent service provider! Fast delivery and professional communication.",
    "Highly recommended! Great quality work and reliable service.",
    "Outstanding experience! Will definitely work with them again.",
    "Professional and trustworthy. Delivered exactly as promised.",
    "Top-tier service! Exceeded all expectations."
  ];

  const handleSendVouch = async () => {
    if (!vouchMessage || !serverId || !channelId) return;
    
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setVouchMessage('');
      // Show success message
    }, 2000);
  };

  const handleAddAccount = () => {
    if (accounts.length < currentTier.maxAccounts) {
      const newAccount = {
        id: accounts.length + 1,
        name: `Account ${accounts.length + 1}`,
        status: 'inactive',
        serverId: '',
        channelId: ''
      };
      setAccounts([...accounts, newAccount]);
    }
  };

  const handleDeleteAccount = (accountId: number) => {
    setAccounts(accounts.filter(acc => acc.id !== accountId));
  };

  return (
    <div className="min-h-screen ultra-dark-bg py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 glass-card border rounded-full mb-4"
                style={{ borderColor: `${currentTier.color}40` }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Settings className="w-4 h-4" style={{ color: currentTier.color }} />
                <span className="text-sm font-mono text-white/90 tracking-wider">CONTROL PANEL</span>
              </motion.div>
              
              <h1 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">
                DASHBOARD
              </h1>
              <p className="text-gray-400">Manage your Discord accounts and vouches</p>
            </div>
            
            <div className="text-right">
              <Badge 
                className="mb-2 text-black font-bold"
                style={{ backgroundColor: currentTier.color }}
              >
                {currentTier.name.toUpperCase()} TIER
              </Badge>
              <div className="text-2xl font-black text-white">
                {tokenBalance} <span className="text-[#00FFC2] text-lg">TOKENS</span>
              </div>
            </div>
          </div>
        </motion.div>

        <Tabs defaultValue="accounts" className="space-y-6">
          <TabsList className="glass-card border-gray-800 bg-transparent">
            <TabsTrigger value="accounts" className="data-[state=active]:bg-[#00FFC2] data-[state=active]:text-black">
              <Users className="w-4 h-4 mr-2" />
              Accounts
            </TabsTrigger>
            <TabsTrigger value="vouches" className="data-[state=active]:bg-[#FF2D9C] data-[state=active]:text-black">
              <MessageSquare className="w-4 h-4 mr-2" />
              Vouches
            </TabsTrigger>
            <TabsTrigger value="automation" className="data-[state=active]:bg-[#FF7A00] data-[state=active]:text-black">
              <Bot className="w-4 h-4 mr-2" />
              Automation
            </TabsTrigger>
          </TabsList>

          {/* Accounts Tab */}
          <TabsContent value="accounts" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Account List */}
              <Card className="glass-card border-gray-800">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white font-black tracking-wider">
                    DISCORD ACCOUNTS
                  </CardTitle>
                  <Button
                    onClick={handleAddAccount}
                    disabled={accounts.length >= currentTier.maxAccounts}
                    className="bg-[#00FFC2] text-black hover:bg-[#00FFC2]/90 font-bold"
                    size="sm"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    ADD ACCOUNT
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {accounts.map((account) => (
                    <div
                      key={account.id}
                      className={`p-4 glass-card border rounded-lg cursor-pointer transition-all duration-300 ${
                        selectedAccount.id === account.id ? 'border-[#00FFC2]' : 'border-gray-700'
                      }`}
                      onClick={() => setSelectedAccount(account)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-white font-bold">{account.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <div className={`w-2 h-2 rounded-full ${
                              account.status === 'active' ? 'bg-[#00FFC2]' : 'bg-gray-500'
                            }`} />
                            <span className="text-gray-400 text-sm capitalize">{account.status}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-400 hover:text-white"
                          >
                            <Edit3 className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteAccount(account.id);
                            }}
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <div className="text-center text-gray-500 text-sm">
                    {accounts.length} / {currentTier.maxAccounts} accounts used
                  </div>
                </CardContent>
              </Card>

              {/* Account Configuration */}
              <Card className="glass-card border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white font-black tracking-wider">
                    ACCOUNT SETTINGS
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="accountName" className="text-white font-bold">
                      Account Name
                    </Label>
                    <Input
                      id="accountName"
                      value={selectedAccount.name}
                      className="glass-card border-gray-700 text-white"
                      placeholder="Enter account name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="serverId" className="text-white font-bold">
                      Server ID
                    </Label>
                    <Input
                      id="serverId"
                      value={serverId}
                      onChange={(e) => setServerId(e.target.value)}
                      className="glass-card border-gray-700 text-white"
                      placeholder="Enter Discord server ID"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="channelId" className="text-white font-bold">
                      Vouch Channel ID
                    </Label>
                    <Input
                      id="channelId"
                      value={channelId}
                      onChange={(e) => setChannelId(e.target.value)}
                      className="glass-card border-gray-700 text-white"
                      placeholder="Enter vouch channel ID"
                    />
                  </div>

                  <Button
                    className="w-full bg-[#00FFC2] text-black hover:bg-[#00FFC2]/90 font-bold py-4"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    SAVE CONFIGURATION
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Vouches Tab */}
          <TabsContent value="vouches" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Vouch Composer */}
              <Card className="glass-card border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white font-black tracking-wider">
                    COMPOSE VOUCH
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-white font-bold">Quick Templates</Label>
                    <div className="grid grid-cols-1 gap-2">
                      {vouchTemplates.map((template, index) => (
                        <button
                          key={index}
                          onClick={() => setVouchMessage(template)}
                          className="text-left p-3 glass-card border border-gray-700 hover:border-[#00FFC2] text-gray-300 text-sm rounded-lg transition-all duration-300"
                        >
                          {template}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="vouchMessage" className="text-white font-bold">
                      Vouch Message
                    </Label>
                    <Textarea
                      id="vouchMessage"
                      value={vouchMessage}
                      onChange={(e) => setVouchMessage(e.target.value)}
                      className="glass-card border-gray-700 text-white min-h-[120px]"
                      placeholder="Type your vouch message here..."
                    />
                    <div className="text-right text-gray-500 text-sm">
                      {vouchMessage.length} / 500 characters
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="customMessage" className="text-white font-bold">
                      Custom Message (Optional)
                    </Label>
                    <Input
                      id="customMessage"
                      value={customMessage}
                      onChange={(e) => setCustomMessage(e.target.value)}
                      className="glass-card border-gray-700 text-white"
                      placeholder="Add custom message or signature"
                    />
                  </div>

                  <Button
                    onClick={handleSendVouch}
                    disabled={isProcessing || !vouchMessage}
                    className="w-full bg-[#FF2D9C] text-white hover:bg-[#FF2D9C]/90 font-bold py-4"
                  >
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        SENDING VOUCH...
                      </div>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        SEND VOUCH (5 TOKENS)
                      </span>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="glass-card border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white font-black tracking-wider">
                    RECENT ACTIVITY
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { type: 'vouch', message: 'Vouch sent to #vouches', time: '2 min ago', status: 'success' },
                    { type: 'config', message: 'Server configuration updated', time: '15 min ago', status: 'success' },
                    { type: 'vouch', message: 'Vouch failed - invalid channel', time: '1 hour ago', status: 'error' },
                    { type: 'vouch', message: 'Vouch sent to #testimonials', time: '2 hours ago', status: 'success' },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 glass-card border border-gray-700 rounded-lg">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.status === 'success' ? 'bg-[#00FFC2]' : 'bg-red-400'
                      }`} />
                      <div className="flex-1">
                        <p className="text-white text-sm">{activity.message}</p>
                        <p className="text-gray-500 text-xs">{activity.time}</p>
                      </div>
                      {activity.status === 'success' ? (
                        <CheckCircle className="w-4 h-4 text-[#00FFC2]" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-red-400" />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Automation Tab */}
          <TabsContent value="automation" className="space-y-6">
            <Card className="glass-card border-gray-800">
              <CardHeader>
                <CardTitle className="text-white font-black tracking-wider">
                  AUTOMATION SETTINGS
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center py-12">
                  <Bot className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Automation Coming Soon</h3>
                  <p className="text-gray-400 max-w-md mx-auto">
                    Advanced automation features including scheduled vouches, 
                    auto-responses, and bulk operations will be available in the next update.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ControlDashboard;