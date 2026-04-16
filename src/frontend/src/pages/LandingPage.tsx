import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowRightLeft,
  Building2,
  CheckCircle,
  Database,
  Lock,
  Search,
  Shield,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useAuth } from "../providers/AuthProvider";

const FEATURES = [
  {
    icon: Building2,
    title: "Register Land",
    description:
      "Add new land parcels to the immutable blockchain registry with full ownership documentation.",
    color: "from-indigo-500/20 to-indigo-500/5",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    icon: ArrowRightLeft,
    title: "Transfer Ownership",
    description:
      "Securely transfer land ownership between parties with cryptographic proof and full audit trail.",
    color: "from-cyan-500/20 to-cyan-500/5",
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
  },
  {
    icon: Database,
    title: "Blockchain Ledger",
    description:
      "Every transaction is stored as an immutable block, validated by cryptographic hashing.",
    color: "from-indigo-500/20 to-indigo-500/5",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    icon: Search,
    title: "Land Search",
    description:
      "Search the registry by land ID, owner name, or location to verify ownership instantly.",
    color: "from-cyan-500/20 to-cyan-500/5",
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
  },
  {
    icon: Shield,
    title: "Role-Based Access",
    description:
      "Government officials and admins have elevated permissions to manage and verify records.",
    color: "from-indigo-500/20 to-indigo-500/5",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    icon: Lock,
    title: "Immutable Records",
    description:
      "Land records can never be altered or deleted — every change is cryptographically signed.",
    color: "from-cyan-500/20 to-cyan-500/5",
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
  },
];

const STATS = [
  { value: "14,280+", label: "Lands Registered", icon: Building2 },
  { value: "8,960+", label: "Transactions", icon: ArrowRightLeft },
  { value: "23,240+", label: "Blockchain Blocks", icon: Database },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Create Your Identity",
    description:
      "Sign in with Internet Identity — no passwords, no central authority.",
  },
  {
    step: "02",
    title: "Register Land",
    description:
      "Submit land details, documents, and location. Instantly committed to the chain.",
  },
  {
    step: "03",
    title: "Transfer & Verify",
    description:
      "Transfer ownership or search records. Every action is transparently recorded.",
  },
];

export default function LandingPage() {
  const { isAuthenticated, login, isLoading } = useAuth();
  const [loggingIn, setLoggingIn] = useState(false);

  const handleLogin = async () => {
    setLoggingIn(true);
    try {
      await login();
    } finally {
      setLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="bg-card border-b border-border sticky top-0 z-30 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center shadow-md">
              <Database className="h-4.5 w-4.5 text-primary-foreground" />
            </div>
            <div className="leading-tight">
              <p className="font-display font-bold text-base text-foreground">
                LandChain
              </p>
              <p className="text-[10px] text-muted-foreground tracking-wide uppercase">
                Registry
              </p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a
              href="#features"
              className="hover:text-foreground transition-colors duration-200"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="hover:text-foreground transition-colors duration-200"
            >
              How It Works
            </a>
            <a
              href="#stats"
              className="hover:text-foreground transition-colors duration-200"
            >
              Stats
            </a>
          </nav>
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button
                  size="sm"
                  className="gap-1.5"
                  data-ocid="landing.dashboard_nav_button"
                >
                  Dashboard <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            ) : (
              <Button
                size="sm"
                onClick={handleLogin}
                disabled={loggingIn || isLoading}
                className="gap-1.5"
                data-ocid="landing.header_login_button"
              >
                {loggingIn ? (
                  <>
                    <span className="h-3.5 w-3.5 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                    Connecting…
                  </>
                ) : (
                  <>Sign In</>
                )}
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-accent py-20 md:py-28 px-4 sm:px-6">
        {/* Background grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, oklch(0.98 0 0) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="container mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left — Text */}
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs font-semibold text-primary-foreground/90 mb-6 backdrop-blur-sm">
                  <Zap className="h-3.5 w-3.5" />
                  Blockchain-Powered · Immutable · Transparent
                </div>
                <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-primary-foreground leading-[1.1] mb-6">
                  LandChain
                  <br />
                  <span className="text-white/70">Registry</span>
                </h1>
                <p className="text-primary-foreground/80 text-lg sm:text-xl mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                  The future of land record management — secure, transparent,
                  and tamper-proof. Register parcels, transfer ownership, and
                  verify history on the blockchain.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                  {isAuthenticated ? (
                    <Link to="/dashboard">
                      <Button
                        size="lg"
                        variant="secondary"
                        className="gap-2 font-semibold shadow-lg"
                        data-ocid="landing.hero_dashboard_button"
                      >
                        Open Dashboard <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  ) : (
                    <Button
                      size="lg"
                      variant="secondary"
                      onClick={handleLogin}
                      disabled={loggingIn || isLoading}
                      className="gap-2 font-semibold shadow-lg"
                      data-ocid="landing.hero_login_button"
                    >
                      {loggingIn ? (
                        <>
                          <span className="h-4 w-4 border-2 border-current/40 border-t-current rounded-full animate-spin" />
                          Connecting…
                        </>
                      ) : (
                        <>
                          Login with Internet Identity{" "}
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  )}
                  <a href="#features">
                    <Button
                      size="lg"
                      variant="outline"
                      className="gap-2 border-white/30 text-primary-foreground hover:bg-white/10 bg-transparent"
                      data-ocid="landing.learn_more_button"
                    >
                      Learn More
                    </Button>
                  </a>
                </div>
                <div className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start">
                  {[
                    "Immutable Records",
                    "Verified Ownership",
                    "Fraud-Proof",
                  ].map((tag) => (
                    <div
                      key={tag}
                      className="flex items-center gap-1.5 text-primary-foreground/80 text-sm"
                    >
                      <CheckCircle className="h-4 w-4 text-white/60" />
                      {tag}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right — Hero Image */}
            <motion.div
              className="flex-1 w-full max-w-xl lg:max-w-none"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20">
                <img
                  src="/assets/generated/landchain-hero.dim_1200x600.png"
                  alt="LandChain blockchain land registry illustration"
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                />
                {/* Overlay stats chip */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                  <div className="flex-1 bg-card/90 backdrop-blur-sm rounded-xl px-4 py-3 border border-border/60 shadow-lg">
                    <p className="text-xs text-muted-foreground">
                      Chain Status
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="font-semibold text-sm text-foreground">
                        Active & Verified
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 bg-card/90 backdrop-blur-sm rounded-xl px-4 py-3 border border-border/60 shadow-lg">
                    <p className="text-xs text-muted-foreground">
                      Latest Block
                    </p>
                    <p className="font-semibold text-sm font-mono text-primary mt-0.5">
                      #23,241
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────────────────── */}
      <section
        id="stats"
        className="bg-card border-b border-border py-12 px-4 sm:px-6"
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  data-ocid={`landing.stat.${i + 1}`}
                >
                  <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary/10 mb-3 mx-auto">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <p className="font-display font-bold text-3xl text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────────── */}
      <section
        id="features"
        className="bg-background py-16 sm:py-20 px-4 sm:px-6"
      >
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/8 border border-primary/15 rounded-full px-4 py-1.5 text-xs font-semibold text-primary mb-4">
              <Database className="h-3.5 w-3.5" />
              Platform Features
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Everything you need for land management
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              A complete suite of tools for registering, managing, and verifying
              land records on an immutable blockchain ledger.
            </p>
          </motion.div>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            data-ocid="landing.features_list"
          >
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.09, duration: 0.5 }}
                  data-ocid={`landing.feature_card.${i + 1}`}
                >
                  <Card className="h-full border border-border hover:border-primary/30 hover:shadow-md transition-smooth group">
                    <CardContent className="p-6 flex flex-col gap-3">
                      <div
                        className={`h-11 w-11 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center group-hover:scale-105 transition-smooth`}
                      >
                        <div
                          className={`h-9 w-9 rounded-lg ${feature.iconBg} flex items-center justify-center`}
                        >
                          <Icon className={`h-5 w-5 ${feature.iconColor}`} />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How It Works ────────────────────────────────────────── */}
      <section
        id="how-it-works"
        className="bg-muted/30 border-t border-border py-16 sm:py-20 px-4 sm:px-6"
      >
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
              How it works
            </h2>
            <p className="text-muted-foreground text-lg max-w-md mx-auto">
              Get started in three simple steps.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.step}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                data-ocid={`landing.how_step.${i + 1}`}
              >
                <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center mb-4 shadow-lg">
                  <span className="font-display font-bold text-primary-foreground text-xl">
                    {step.step}
                  </span>
                </div>
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden md:block absolute mt-8 ml-40 h-0.5 w-20 bg-primary/20" />
                )}
                <h3 className="font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────────────────── */}
      <section className="bg-gradient-to-r from-primary to-accent py-14 px-4 sm:px-6">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-primary-foreground mb-4">
              Ready to secure your land records?
            </h2>
            <p className="text-primary-foreground/80 mb-8 text-lg max-w-md mx-auto">
              Join thousands of property owners and government officials using
              LandChain for trusted land registry.
            </p>
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-2 font-semibold shadow-lg"
                  data-ocid="landing.cta_dashboard_button"
                >
                  Open Dashboard <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            ) : (
              <Button
                size="lg"
                variant="secondary"
                onClick={handleLogin}
                disabled={loggingIn || isLoading}
                className="gap-2 font-semibold shadow-lg"
                data-ocid="landing.cta_login_button"
              >
                {loggingIn ? (
                  <>
                    <span className="h-4 w-4 border-2 border-current/40 border-t-current rounded-full animate-spin" />
                    Connecting…
                  </>
                ) : (
                  <>
                    Get Started — It&apos;s Free{" "}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="bg-card border-t border-border px-4 sm:px-6 py-6">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-md bg-primary flex items-center justify-center">
              <Database className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-sm text-foreground">
              LandChain Registry
            </span>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()}.{" "}
            <span className="text-foreground/60">
              Immutable · Transparent · Secure.
            </span>{" "}
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <a
              href="#features"
              className="hover:text-foreground transition-colors duration-200"
            >
              Features
            </a>
            <a
              href="#stats"
              className="hover:text-foreground transition-colors duration-200"
            >
              Stats
            </a>
            <a
              href="#how-it-works"
              className="hover:text-foreground transition-colors duration-200"
            >
              How It Works
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
