"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useState, useCallback } from "react";
import { AppShell } from "./components/AppShell";
import { Navigation } from "./components/Navigation";
import { BrowseTasks } from "./components/BrowseTasks";
import { PostTask } from "./components/PostTask";
import { Collaborate } from "./components/Collaborate";
import { Profile } from "./components/Profile";
import { PrimaryButton } from "./components/PrimaryButton";

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("browse");
  const [isConnected, setIsConnected] = useState(false);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  const renderContent = () => {
    if (!isConnected) {
      return (
        <div className="text-center space-y-6 py-12">
          <div className="space-y-4">
            <h1 className="typography-display">Welcome to GigConnect</h1>
            <p className="text-muted typography-body max-w-sm mx-auto">
              Find local tasks and collaborators instantly. Build your reputation on Base.
            </p>
          </div>
          
          <div className="card space-y-4">
            <div className="w-16 h-16 bg-primary rounded-full mx-auto flex items-center justify-center text-white text-2xl">
              🤝
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Get Started</h3>
              <p className="text-muted text-sm">Connect your wallet to start finding tasks or posting gigs</p>
            </div>
            <Wallet className="w-full">
              <ConnectWallet className="w-full">
                <PrimaryButton variant="connect" className="w-full">
                  Connect Wallet
                </PrimaryButton>
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                  <EthBalance />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="card">
              <div className="text-2xl mb-2">🔍</div>
              <h4 className="font-semibold text-sm">Find Tasks</h4>
              <p className="text-xs text-muted">Browse local opportunities</p>
            </div>
            <div className="card">
              <div className="text-2xl mb-2">➕</div>
              <h4 className="font-semibold text-sm">Post Gigs</h4>
              <p className="text-xs text-muted">Get help quickly</p>
            </div>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case "browse":
        return <BrowseTasks />;
      case "post":
        return <PostTask />;
      case "collaborate":
        return <Collaborate />;
      case "profile":
        return <Profile />;
      default:
        return <BrowseTasks />;
    }
  };

  // Mock connection state - in real app this would come from wallet connection
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsConnected(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AppShell>
      <div className="flex flex-col min-h-screen">
        {isConnected && (
          <header className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold">GigConnect</h2>
              <p className="text-sm text-muted">Find. Connect. Earn.</p>
            </div>
            <div className="flex items-center gap-3">
              {context && !context.client.added && (
                <button
                  onClick={handleAddFrame}
                  className="text-primary text-sm hover:underline"
                >
                  + Save App
                </button>
              )}
              <Wallet>
                <ConnectWallet>
                  <Avatar className="w-8 h-8" />
                </ConnectWallet>
                <WalletDropdown>
                  <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                    <Avatar />
                    <Name />
                    <Address />
                    <EthBalance />
                  </Identity>
                  <WalletDropdownDisconnect />
                </WalletDropdown>
              </Wallet>
            </div>
          </header>
        )}

        <main className="flex-1">
          {renderContent()}
        </main>

        {isConnected && (
          <Navigation 
            activeTab={activeTab} 
            onTabChange={setActiveTab}
          />
        )}

        <footer className="text-center py-4">
          <button
            onClick={() => openUrl("https://base.org/builders/minikit")}
            className="text-muted text-xs hover:text-text"
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </AppShell>
  );
}
