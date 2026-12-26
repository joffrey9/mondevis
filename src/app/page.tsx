import Link from "next/link";
import {
  ArrowRight, CheckCircle, FileText, Send, BarChart3,
  Sparkles, Mail, PenTool, ChevronDown,
} from "lucide-react";
import ScrollReveal from "./components/ScrollReveal";
import Navbar from "./components/Navbar";

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/mondedevis",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/mondedevis",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.67.51.72.28 1.33.66 1.94 1.26.6.61.98 1.22 1.26 1.94.27.7.46 1.5.51 2.67.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.51 2.67-.28.72-.66 1.33-1.26 1.94-.61.6-1.22.98-1.94 1.26-.7.27-1.5.46-2.67.51-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.67-.51a5.4 5.4 0 0 1-1.94-1.26 5.4 5.4 0 0 1-1.26-1.94c-.27-.7-.46-1.5-.51-2.67C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.24-1.97.51-2.67.28-.72.66-1.33 1.26-1.94.61-.6 1.22-.98 1.94-1.26.7-.27 1.5-.46 2.67-.51C8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.49.01-4.72.07-1.08.05-1.67.23-2.06.38-.52.2-.89.44-1.28.83-.39.39-.63.76-.83 1.28-.15.39-.33.98-.38 2.06C2.67 9.85 2.66 10.19 2.66 12s.01 2.15.07 3.38c.05 1.08.23 1.67.38 2.06.2.52.44.89.83 1.28.39.39.76.63 1.28.83.39.15.98.33 2.06.38 1.23.06 1.57.07 4.72.07s3.49-.01 4.72-.07c1.08-.05 1.67-.23 2.06-.38.52-.2.89-.44 1.28-.83.39-.39.63-.76.83-1.28.15-.39.33-.98.38-2.06.06-1.23.07-1.57.07-3.38s-.01-2.15-.07-3.38c-.05-1.08-.23-1.67-.38-2.06-.2-.52-.44-.89-.83-1.28a3.6 3.6 0 0 0-1.28-.83c-.39-.15-.98-.33-2.06-.38C15.49 4.01 15.15 4 12 4Zm0 3.06a4.94 4.94 0 1 1 0 9.88 4.94 4.94 0 0 1 0-9.88Zm0 8.14a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Zm6.3-8.34a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/joffrey-fortemps-b56664a7",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.36-1.85c3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@mondedevis.eu",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M19.32 6.42a5.7 5.7 0 0 1-3.36-1.09 5.7 5.7 0 0 1-2.02-2.83h-2.9v12.1a2.7 2.7 0 1 1-1.93-2.59V9.05a5.6 5.6 0 1 0 4.83 5.55V8.1a8.6 8.6 0 0 0 5.38 1.84V6.42Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@joffreyfortemps5372",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#fafbff]">
      {/* Halos flous — même décor que /pricing */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="floating-shape w-96 h-96 bg-gradient-to-br from-violet-400 to-indigo-600 -top-20 -left-20 animate-float" />
        <div className="floating-shape w-80 h-80 bg-gradient-to-br from-pink-400 to-rose-500 top-1/3 -right-32 animate-float-delayed" />
        <div className="floating-shape w-72 h-72 bg-gradient-to-br from-indigo-300 to-violet-400 bottom-0 left-1/4 animate-float" />
      </div>

      {/* ── HAUTE BARRE D'URGENCE ── */}
      <header className="relative z-40 bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-100">
        <div className="max-w-7xl mx-auto px-6 py-2 text-center text-xs sm:text-sm font-medium">
          <span className="sm:hidden">⚠️ Obligation Peppol 2026 : conformez votre entreprise dès aujourd&apos;hui.</span>
          <span className="hidden sm:inline">⚠️ Obligation Peppol 2026 : mettez votre entreprise en conformité dès aujourd&apos;hui, en toute simplicité.</span>
        </div>
      </header>

      <Navbar />

      {/* ── HERO SECTION ── */}
      <section className="relative pt-12 pb-20 md:pt-16 md:pb-28">
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/70 bg-white/70 backdrop-blur px-4 py-1.5 text-xs font-semibold text-indigo-600 mb-6">
                <Sparkles className="w-4 h-4" />
                Conforme Peppol · Obligation belge 2026
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.08] tracking-tight">
                La facturation Peppol{" "}
                <span className="gradient-text">sans la prise de tête</span>.
              </h1>
              <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-lg">
                Générez vos devis et envoyez vos factures conformes en 3 clics.
              </p>
              <p className="mt-4 text-base text-gray-500 max-w-lg">
                Conçu pour les indépendants, artisans et TPE qui refusent les logiciels comptables
                complexes à 40€/mois. Simple, rapide et 100 % conforme à la législation européenne.
              </p>
              <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-indigo-600">
                <Sparkles className="w-4 h-4" />
                Nouveau : Max, l&apos;assistant qui vous aide à créer vos plans techniques et vos devis, par texte ou par la voix.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/auth/signin"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-100 hover:from-indigo-700 hover:to-violet-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                >
                  Essayer gratuitement
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold bg-white/70 backdrop-blur text-indigo-600 border border-indigo-200/70 hover:border-indigo-400 hover:shadow-md transition-all duration-300"
                >
                  Voir les tarifs
                </Link>
              </div>
              <p className="mt-3 text-xs text-gray-400">
                14 jours sans engagement • Aucune carte bancaire requise • Prêt en 2 minutes
              </p>
            </div>

            <div className="hidden lg:flex justify-center">
              <div className="w-full max-w-md rounded-2xl bg-white/80 backdrop-blur border border-gray-200/60 shadow-xl shadow-indigo-100 overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-50/80 border-b border-gray-200/70">
                  <span className="w-3 h-3 rounded-full bg-red-400" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400" />
                  <span className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="ml-2 text-xs font-medium text-gray-400">Facture FAC-2026-014</span>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900">Client : Menuiserie Dupont</span>
                    <span className="px-2 py-1 rounded-full bg-green-50 text-green-600 text-xs font-semibold">Prête</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Pose de 3 châssis</span><span>1 250,00 €</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Main d&apos;oeuvre</span><span>320,00 €</span>
                    </div>
                    <div className="border-t border-gray-200/70 pt-2 flex justify-between text-sm font-bold text-gray-900">
                      <span>Total HT</span><span>1 570,00 €</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold shadow-md shadow-indigo-100">
                    <Send className="w-4 h-4" />
                    Envoyer via Peppol
                  </div>
                  <p className="text-center text-xs text-gray-400">Reçu par le client en 2 secondes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BADGES DE RÉASSURANCE ── */}
      <section className="relative pb-4">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl bg-white/70 backdrop-blur border border-gray-200/60 shadow-sm px-6 py-5">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
              <span>Conforme Réseau Peppol (Format UBL)</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
              <span>Prêt pour l&apos;obligation belge 2026</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Sparkles className="w-4 h-4 text-yellow-500 shrink-0" />
              <span>Prise en main en 3 minutes chrono</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Mail className="w-4 h-4 text-indigo-500 shrink-0" />
              <span>Export facile pour votre comptable</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMMENT ÇA MARCHE EN 3 ÉTAPES ── */}
      <section id="how-it-works" className="relative scroll-mt-20 py-20 md:py-24">
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">
              Être en règle <span className="gradient-text">n&apos;a jamais été aussi simple</span>
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              Trois étapes et votre facture est conforme et envoyée.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <ScrollReveal>
              <div className="h-full bg-white/70 backdrop-blur border border-gray-200/50 rounded-2xl p-6 shadow-sm card-3d">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4">
                  <PenTool className="w-7 h-7 text-indigo-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Étape 1 : créez votre devis ou facture</h3>
                <p className="mt-2 text-gray-500">
                  Remplissez les informations de votre client en quelques secondes grâce à notre
                  interface épurée.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <div className="h-full bg-white/70 backdrop-blur border border-gray-200/50 rounded-2xl p-6 shadow-sm card-3d">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4">
                  <Send className="w-7 h-7 text-indigo-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Étape 2 : un clic pour transformer et valider</h3>
                <p className="mt-2 text-gray-500">
                  Le devis est accepté ? Transformez-le instantanément en facture officielle aux
                  normes légales.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={240}>
              <div className="h-full bg-white/70 backdrop-blur border border-gray-200/50 rounded-2xl p-6 shadow-sm card-3d">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4">
                  <BarChart3 className="w-7 h-7 text-indigo-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Étape 3 : envoi direct sur Peppol</h3>
                <p className="mt-2 text-gray-500">
                  Envoyez la facture directement sur le réseau Peppol de votre client et recevez une
                  confirmation de réception instantanée.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── POURQUOI CHOISIR MON DEVIS ? ── */}
      <section id="features" className="relative scroll-mt-20 py-20 md:py-24">
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">
              Oubliez les logiciels <span className="gradient-text">usines à gaz</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white/70 backdrop-blur border border-gray-200/50 rounded-2xl p-8 shadow-sm">
              <FileText className="w-8 h-8 text-indigo-500 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Face à Word &amp; Excel</h3>
              <p className="text-gray-500">
                Vos tableurs ne seront plus légaux pour les factures B2B. Avec Monde Devis, vous
                gardez la même simplicité, la conformité Peppol en plus.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur border border-gray-200/50 rounded-2xl p-8 shadow-sm">
              <BarChart3 className="w-8 h-8 text-indigo-500 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Face aux gros logiciels à 40€/mois</h3>
              <p className="text-gray-500">
                Vous n&apos;avez pas besoin de 200 fonctionnalités inutiles. Vous payez uniquement
                pour ce dont vous avez besoin : devis, factures, envoi Peppol.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur border border-gray-200/50 rounded-2xl p-8 shadow-sm">
              <Mail className="w-8 h-8 text-indigo-500 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Comptable-friendly</h3>
              <p className="text-gray-500">
                Téléchargez vos fichiers ou transmettez-les à votre fiduciaire en un clic à la fin
                du trimestre.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── GRILLE TARIFAIRE ── */}
      <section id="pricing" className="relative scroll-mt-20 py-20 md:py-24">
        <div className="relative max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">
              Un prix juste, <span className="gradient-text">pensé pour les indépendants</span>
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Des plans clairs, sans surprise, adaptés à votre activité.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            <div className="card-3d bg-white/70 backdrop-blur border border-gray-200/50 rounded-2xl p-8 shadow-sm h-full">
              <h3 className="text-lg font-semibold text-gray-900">Offre Découverte</h3>
              <p className="text-xs text-gray-400 mt-1">Idéal pour tester</p>
              <p className="mt-4">
                <span className="text-5xl font-extrabold text-gray-900">0</span>
                <span className="text-sm text-gray-400 ml-1">€/mois</span>
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-3 text-sm text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                  <span>3 factures Peppol offertes</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                  <span>Devis illimités</span>
                </li>
              </ul>
              <Link
                href="/auth/register"
                className="block mt-8 w-full text-center px-4 py-3.5 rounded-xl font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md transition-all duration-300"
              >
                Créer mon compte
              </Link>
            </div>

            <div className="pricing-popular card-3d bg-white border-2 border-transparent rounded-2xl p-8 shadow-xl shadow-indigo-100 h-full">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-semibold px-5 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                ✨ Le plus populaire
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Offre Pro (Recommandé)</h3>
              <p className="text-xs text-gray-400 mt-1">Envois Peppol illimités</p>
              <p className="mt-4">
                <span className="text-5xl font-extrabold gradient-text">9,99</span>
                <span className="text-sm text-gray-400 ml-1">€/mois</span>
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-3 text-sm text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                  <span>Devis et Factures illimités</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                  <span>Support réactif par email</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                  <span>Sans engagement, résiliable à tout moment</span>
                </li>
              </ul>
              <Link
                href="/pricing"
                className="block mt-8 w-full text-center px-6 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-100 hover:from-indigo-700 hover:to-violet-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                Démarrer l&apos;essai gratuit
              </Link>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-gray-500">
            Tarifs HT. TVA applicable selon pays.{" "}
            <Link href="/pricing" className="font-medium text-indigo-600 hover:underline">
              Voir la grille détaillée →
            </Link>
          </p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="relative scroll-mt-20 py-20 md:py-24">
        <div className="relative max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">
              Questions <span className="gradient-text">fréquentes</span>
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Tout ce qu&apos;il faut savoir avant de créer votre premier devis.
            </p>
          </div>

          <div className="space-y-3">
            <details className="group bg-white/70 backdrop-blur border border-gray-200/50 rounded-2xl px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                <span>MonDevis est-il conforme à l&apos;obligation Peppol 2026 ?</span>
                <ChevronDown className="w-5 h-5 text-indigo-500 shrink-0 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-gray-500">
                Oui. Les factures sont générées au format UBL et envoyées sur le réseau Peppol,
                la norme exigée pour les échanges entre entreprises en Belgique.
              </p>
            </details>

            <details className="group bg-white/70 backdrop-blur border border-gray-200/50 rounded-2xl px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                <span>Faut-il des connaissances en comptabilité ?</span>
                <ChevronDown className="w-5 h-5 text-indigo-500 shrink-0 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-gray-500">
                Non. La TVA est calculée automatiquement selon le pays et le type de prestation,
                et les totaux se mettent à jour au fur et à mesure que vous saisissez vos lignes.
              </p>
            </details>

            <details className="group bg-white/70 backdrop-blur border border-gray-200/50 rounded-2xl px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                <span>Puis-je essayer sans carte bancaire ?</span>
                <ChevronDown className="w-5 h-5 text-indigo-500 shrink-0 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-gray-500">
                Oui. L&apos;offre Découverte permet 3 devis par mois sans carte, et l&apos;essai Pro
                de 14 jours ne demande pas de moyen de paiement.
              </p>
            </details>

            <details className="group bg-white/70 backdrop-blur border border-gray-200/50 rounded-2xl px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                <span>Que se passe-t-il à la fin de l&apos;essai gratuit ?</span>
                <ChevronDown className="w-5 h-5 text-indigo-500 shrink-0 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-gray-500">
                Vous choisissez de continuer ou non. Sans abonnement, votre compte repasse
                simplement sur l&apos;offre gratuite : rien n&apos;est prélevé automatiquement.
              </p>
            </details>

            <details className="group bg-white/70 backdrop-blur border border-gray-200/50 rounded-2xl px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                <span>Puis-je résilier à tout moment ?</span>
                <ChevronDown className="w-5 h-5 text-indigo-500 shrink-0 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-gray-500">
                Oui, en un clic depuis votre tableau de bord. L&apos;abonnement reste actif
                jusqu&apos;à la fin de la période déjà payée, sans frais de résiliation.
              </p>
            </details>

            <details className="group bg-white/70 backdrop-blur border border-gray-200/50 rounded-2xl px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                <span>Où sont hébergées mes données ?</span>
                <ChevronDown className="w-5 h-5 text-indigo-500 shrink-0 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-gray-500">
                Vos devis, factures et données clients sont stockés dans une base PostgreSQL
                managée hébergée en Europe, conformément au RGPD.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative mt-8 border-t border-gray-200/60 bg-white/60 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-md">
                  <PenTool className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-extrabold text-gray-900 tracking-tight">
                  Mon<span className="gradient-text">Devis</span>
                </span>
              </div>
              <p className="text-sm text-gray-500">
                Logiciel de facturation Peppol pour indépendants et TPE.
              </p>
              <p className="mt-5 text-sm text-gray-500">Société : Mon Devis</p>
              <p className="mt-1 text-sm text-gray-500">TVA : BE0891.930.638</p>
              <a
                href="mailto:hello@mondedevis.eu"
                className="mt-3 inline-block text-sm text-indigo-600 hover:underline"
              >
                hello@mondedevis.eu
              </a>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Liens utiles</h4>
              <div className="space-y-3 text-sm text-gray-500">
                <Link href="/mentions-legales" className="block hover:text-indigo-600 transition-colors">
                  Mentions légales
                </Link>
                <Link href="/cgv" className="block hover:text-indigo-600 transition-colors">
                  Conditions générales
                </Link>
                <Link href="/confidentialite" className="block hover:text-indigo-600 transition-colors">
                  Politique de confidentialité
                </Link>
                <Link href="/pricing" className="block hover:text-indigo-600 transition-colors">
                  Tarifs
                </Link>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Réseaux sociaux</h4>
              <div className="flex gap-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="w-10 h-10 rounded-xl bg-white border border-gray-200/70 text-gray-500 flex items-center justify-center hover:text-indigo-600 hover:border-indigo-300 hover:shadow-md transition-all duration-300"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
              <p className="mt-4 text-sm text-gray-500">
                Suivez les nouveautés et les conseils pour artisans.
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
            <p>© {new Date().getFullYear()} Monde Devis. Tous droits réservés.</p>
            <p>Conforme Peppol 2026 • Conformité européenne</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
