"use client";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ethers } from 'ethers';
import { Smartphone, Send, ArrowRightLeft, List, ShieldCheck } from 'lucide-react';

export default function DroidWallet() {
  const [balance, setBalance] = useState("0.00");
  const [mtfBalance, setMtfBalance] = useState("0");
  const [walletAddress, setWalletAddress] = useState("");

  // Baby Step: Auto-generate wallet on load
  useEffect(() => {
    const savedKey = localStorage.getItem("droid_key");
    if (!savedKey) {
      const newWallet = ethers.Wallet.createRandom();
      localStorage.setItem("droid_key", newWallet.privateKey);
      setWalletAddress(newWallet.address);
    } else {
      const wallet = new ethers.Wallet(savedKey);
      setWalletAddress(wallet.address);
    }
  }, []);

  return (
    <div className="min-h-screen bg-black text-cyan-400 font-mono overflow-hidden relative selection:bg-cyan-500/30">
      {/* BACKGROUND GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      <main className="relative z-10 max-w-md mx-auto min-h-screen p-6 flex flex-col">
        
        {/* HEADER */}
        <div className="flex justify-between items-center mb-10 border-b border-cyan-900/50 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_cyan]"></div>
            <span className="tracking-[0.3em] text-xs">DROID // ONLINE</span>
          </div>
          <div className="text-[10px] opacity-50">{walletAddress.slice(0,6)}...{walletAddress.slice(-4)}</div>
        </div>

        {/* BALANCE CORE */}
        <div className="text-center mb-12 relative group">
          <div className="absolute inset-0 bg-cyan-500/5 blur-3xl rounded-full group-hover:bg-cyan-500/10 transition-all duration-1000"></div>
          <h2 className="text-xs tracking-widest text-cyan-600 mb-2">TOTAL ASSETS</h2>
          <div className="text-5xl font-bold text-white drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]">
            ${balance}
          </div>
          <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/30 text-[10px]">
            <ShieldCheck size={10} /> 
            <span>SEM-NON-CUSTODIAL // SECURED</span>
          </div>
        </div>

        {/* ACTION ORBIT */}
        <div className="grid grid-cols-4 gap-4 mb-12">
          {[
            { icon: Smartphone, label: "DEPOSIT" },
            { icon: Send, label: "SEND" },
            { icon: ArrowRightLeft, label: "SWAP" },
            { icon: List, label: "TOKENS" }
          ].map((item, i) => (
            <motion.button 
              key={i}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(6,182,212,0.1)" }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center gap-2 p-3 rounded-xl border border-cyan-900/50 bg-black/40 backdrop-blur-md"
            >
              <item.icon size={20} />
              <span className="text-[10px] tracking-wider">{item.label}</span>
            </motion.button>
          ))}
        </div>

        {/* ASSET LIST */}
        <div className="flex-1 space-y-3">
            <h3 className="text-xs text-cyan-600 mb-4 tracking-widest">DETECTED SIGNALS</h3>
            
            {/* MTF CARD */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="p-4 border-l-2 border-cyan-400 bg-gradient-to-r from-cyan-950/30 to-transparent backdrop-blur-sm"
            >
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="font-bold text-white tracking-widest">MTF</span>
                  <span className="text-[10px] text-cyan-400/60">GAS TOKEN</span>
                </div>
                <div className="text-right">
                  <div className="font-mono text-white">{mtfBalance} MTF</div>
                  <div className="text-[10px] text-green-400">+3% BONUS ACTIVE</div>
                </div>
              </div>
            </motion.div>

             {/* OTHER TOKENS (Example) */}
             <div className="p-4 border-l-2 border-gray-800 bg-black/40">
                <div className="flex justify-between items-center opacity-50">
                  <span>BNB</span>
                  <span>0.000</span>
                </div>
             </div>
        </div>

      </main>
    </div>
  );
}