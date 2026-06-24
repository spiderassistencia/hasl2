import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ShoppingCart, X, Plus, Minus, Shield, Sword, Gem, Flame, Zap, Handshake, Lock, Truck, Star, Ticket, DoorOpen, Coins, Trash2 } from "lucide-react";
import siteBg from "@/assets/site-background.jpg";
import hasLogo from "@/assets/has-logo.png";
import artSets from "@/assets/card-sets.png";
import artArmas from "@/assets/card-armas.png";
import artJoias from "@/assets/card-joias.png";
import artSa from "@/assets/card-sa.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HAS - Lista Atualizada MegaPvP" },
      { name: "description", content: "Preços justos, entrega rápida e 100% seguro. Equipe seu personagem e domine o MegaPvP!" },
    ],
  }),
  component: Index,
});

type Item = { id: string; name: string; price: number; sub?: string };
type Category = {
  id: string;
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  accent: "red" | "blue" | "purple" | "green" | "orange";
  items: Item[];
  art?: string;
};

const CATEGORIES: Category[] = [
  {
    id: "mais-vendidos",
    title: "Mais Vendidos",
    icon: <Star className="h-5 w-5" />,
    accent: "red",
    items: [
      { id: "tatto-lv3", name: "Tatto Lv.3", price: 50 },
      { id: "tatto-aio", name: "Tatto AIO", price: 800 },
      { id: "dungeon", name: "Dungeon", sub: "CADA", price: 0.5 },
      { id: "tkt", name: "TKT", sub: "CADA", price: 0.5 },
      { id: "gold-bar", name: "Gold Bar", sub: "(1K)", price: 1 },
    ],
  },
  {
    id: "sets",
    title: "Sets",
    subtitle: "(TT ou DY)",
    icon: <Shield className="h-5 w-5" />,
    accent: "blue",
    art: artSets,
    items: [
      { id: "set-0", name: "SET +0", price: 125 },
      { id: "set-10", name: "SET +10", price: 200 },
      { id: "set-11", name: "SET +11", price: 300 },
      { id: "set-12", name: "SET +12", price: 400 },
      { id: "set-13", name: "SET +13", price: 500 },
      { id: "set-14", name: "SET +14", price: 600 },
      { id: "set-15", name: "SET +15", price: 700 },
      { id: "set-16", name: "SET +16", price: 800 },
    ],
  },
  {
    id: "armas",
    title: "Armas Epic ou DY",
    icon: <Sword className="h-5 w-5" />,
    accent: "purple",
    art: artArmas,
    items: [
      { id: "arma-0", name: "ARMA +0", price: 300 },
      { id: "arma-10", name: "ARMA +10", price: 350 },
      { id: "arma-11", name: "ARMA +11", price: 400 },
      { id: "arma-12", name: "ARMA +12", price: 500 },
      { id: "arma-13", name: "ARMA +13", price: 600 },
      { id: "arma-14", name: "ARMA +14", price: 800 },
      { id: "arma-15", name: "ARMA +15", price: 1000 },
      { id: "arma-16", name: "ARMA +16", price: 1500 },
    ],
  },
  {
    id: "joias",
    title: "Joias Boss",
    subtitle: "(SET COMPLETO)",
    icon: <Gem className="h-5 w-5" />,
    accent: "green",
    art: artJoias,
    items: [
      { id: "joia-10", name: "+10", price: 70 },
      { id: "joia-11", name: "+11", price: 100 },
      { id: "joia-12", name: "+12", price: 250 },
      { id: "joia-13", name: "+13", price: 500 },
      { id: "joia-14", name: "+14", price: 800 },
      { id: "joia-15", name: "+15", price: 1100 },
      { id: "joia-16", name: "+16", price: 1500 },
    ],
  },
  {
    id: "sa",
    title: "Sets ou Armas com SA",
    icon: <Flame className="h-5 w-5" />,
    accent: "orange",
    art: artSa,
    items: [
      { id: "sa-10", name: "+10", price: 12 },
      { id: "sa-11", name: "+11", price: 25 },
      { id: "sa-12", name: "+12", price: 50 },
      { id: "sa-13", name: "+13", price: 75 },
      { id: "sa-14", name: "+14", price: 300 },
      { id: "sa-15", name: "+15", price: 600 },
      { id: "sa-16", name: "+16", price: 1200 },
    ],
  },
];

const ACCENT_STYLES: Record<Category["accent"], { headerBg: string; border: string; price: string; icon: string }> = {
  red:    { headerBg: "linear-gradient(180deg, oklch(0.32 0.13 25), oklch(0.18 0.08 25))", border: "oklch(0.55 0.18 25 / 0.5)", price: "text-amber-300", icon: "text-amber-300" },
  blue:   { headerBg: "linear-gradient(180deg, oklch(0.28 0.1 255), oklch(0.15 0.06 255))", border: "oklch(0.5 0.15 255 / 0.5)", price: "text-amber-300", icon: "text-amber-200" },
  purple: { headerBg: "linear-gradient(180deg, oklch(0.3 0.13 310), oklch(0.16 0.08 310))", border: "oklch(0.5 0.18 310 / 0.5)", price: "text-amber-300", icon: "text-fuchsia-200" },
  green:  { headerBg: "linear-gradient(180deg, oklch(0.32 0.12 165), oklch(0.16 0.07 165))", border: "oklch(0.5 0.15 165 / 0.5)", price: "text-amber-300", icon: "text-emerald-200" },
  orange: { headerBg: "linear-gradient(180deg, oklch(0.35 0.16 50), oklch(0.18 0.09 40))", border: "oklch(0.6 0.18 50 / 0.5)", price: "text-amber-300", icon: "text-orange-300" },
};

const ITEM_ICONS: Record<string, React.ReactNode> = {
  "tatto-lv3": <Zap className="h-5 w-5" />,
  "tatto-aio": <Star className="h-5 w-5" />,
  "dungeon": <DoorOpen className="h-5 w-5" />,
  "tkt": <Ticket className="h-5 w-5" />,
  "gold-bar": <Coins className="h-5 w-5" />,
};

const fmtBRL = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: n % 1 === 0 ? 0 : 2 });

type CartLine = { id: string; name: string; price: number; qty: number; category: string };

function Index() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (catTitle: string, item: Item) => {
    setCart((c) => {
      const existing = c.find((l) => l.id === item.id);
      if (existing) return c.map((l) => (l.id === item.id ? { ...l, qty: l.qty + 1 } : l));
      return [...c, { id: item.id, name: item.name, price: item.price, qty: 1, category: catTitle }];
    });
    setCartOpen(true);
  };

  const inc = (id: string) => setCart((c) => c.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)));
  const dec = (id: string) =>
    setCart((c) => c.flatMap((l) => (l.id === id ? (l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : []) : [l])));
  const remove = (id: string) => setCart((c) => c.filter((l) => l.id !== id));

  const total = useMemo(() => cart.reduce((s, l) => s + l.price * l.qty, 0), [cart]);
  const itemCount = cart.reduce((s, l) => s + l.qty, 0);

  return (
    <div className="relative min-h-screen text-foreground">
      {/* Site-wide fixed background */}
      <div
        aria-hidden
        className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${siteBg})` }}
      />
      <div aria-hidden className="fixed inset-0 -z-10 bg-background/75" />

      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-amber-500/20 bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <img src={hasLogo} alt="HAS" className="h-9 w-auto" width={120} height={70} />
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 rounded-md border border-amber-500/40 bg-gradient-to-b from-amber-600/20 to-amber-900/20 px-4 py-2 font-display text-sm font-semibold text-amber-200 transition hover:from-amber-500/30 hover:to-amber-800/30"
          >
            <ShoppingCart className="h-4 w-4" />
            Carrinho
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-amber-500 px-1.5 text-xs font-bold text-black">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-amber-500/20">
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background/60" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 text-center md:py-20">
          <div className="mb-6 flex justify-center gap-6">
            <Badge icon={<Lock className="h-4 w-4" />} label="COMPRA" sub="100% SEGURA" />
            <Badge icon={<Truck className="h-4 w-4" />} label="ENTREGA" sub="RÁPIDA" hideOnMobile />
          </div>
          <img
            src={hasLogo}
            alt="HAS"
            className="mx-auto h-40 w-auto drop-shadow-[0_0_40px_rgba(180,60,255,0.45)] md:h-56"
            width={896}
            height={512}
          />
          <p className="mx-auto mt-6 max-w-xl font-display text-sm tracking-[0.25em] text-amber-100/80 md:text-base">
            PREÇOS JUSTOS • ENTREGA RÁPIDA • 100% SEGURO
          </p>
        </div>
      </section>

      {/* Categories grid */}
      <main className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {CATEGORIES.map((cat) => (
            <CategoryPanel
              key={cat.id}
              cat={cat}
              onAdd={(item) => addToCart(cat.title, item)}
            />
          ))}
        </div>

        {/* Bottom benefits */}
        <section className="mt-12 grid gap-4 rounded-xl border border-amber-500/30 bg-gradient-to-b from-amber-950/40 to-background/60 p-6 backdrop-blur-sm md:grid-cols-4">
          <Benefit icon={<Shield className="h-7 w-7" />} title="COMPRA 100% SEGURA" sub="SEU DINHEIRO PROTEGIDO" />
          <Benefit icon={<Zap className="h-7 w-7" />} title="ENTREGA RÁPIDA" sub="RECEBA SEUS ITENS NO PRAZO" />
          <Benefit icon={<Handshake className="h-7 w-7" />} title="ATENDIMENTO TOP" sub="SUPORTE RÁPIDO E EFICIENTE" />
          <div className="flex flex-col items-center justify-center rounded-lg border border-amber-500/40 bg-gradient-to-b from-amber-700/20 to-amber-950/40 p-4 text-center">
            <p className="font-display text-sm font-semibold tracking-wider text-amber-100">EQUIPE SEU PERSONAGEM</p>
            <p className="text-gold-gradient font-display text-xl font-black tracking-wider">E DOMINE O MEGAPVP!</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-amber-500/20 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} HAS — Todos os direitos reservados.
      </footer>

      {/* Cart drawer */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        total={total}
        onInc={inc}
        onDec={dec}
        onRemove={remove}
      />
    </div>
  );
}

function Badge({ icon, label, sub, hideOnMobile }: { icon: React.ReactNode; label: string; sub: string; hideOnMobile?: boolean }) {
  return (
    <div className={`flex items-center gap-2 rounded-md border border-amber-500/40 bg-black/60 px-3 py-2 ${hideOnMobile ? "hidden sm:flex" : ""}`}>
      <span className="text-amber-300">{icon}</span>
      <div className="text-left leading-tight">
        <div className="font-display text-[10px] font-bold tracking-wider text-amber-200">{label}</div>
        <div className="font-display text-[10px] tracking-wider text-amber-100/70">{sub}</div>
      </div>
    </div>
  );
}

function Benefit({ icon, title, sub }: { icon: React.ReactNode; title: string; sub: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-300">
        {icon}
      </div>
      <div>
        <div className="font-display text-sm font-bold tracking-wider text-amber-100">{title}</div>
        <div className="text-xs text-muted-foreground tracking-wide">{sub}</div>
      </div>
    </div>
  );
}

function CategoryPanel({
  cat,
  onAdd,
}: {
  cat: Category;
  onAdd: (item: Item) => void;
}) {
  const a = ACCENT_STYLES[cat.accent];
  return (
    <div
      className="panel-frame flex flex-col overflow-hidden bg-black/60 backdrop-blur-sm"
      style={{ borderColor: a.border } as React.CSSProperties}
    >
      <div
        className="flex items-center gap-2 px-4 py-3"
        style={{ background: a.headerBg }}
      >
        <span className={a.icon}>{cat.icon}</span>
        <div>
          <h3 className="font-display text-base font-bold tracking-wider text-amber-100 leading-tight">
            {cat.title}
          </h3>
          {cat.subtitle && (
            <span className="font-display text-[10px] tracking-wider text-amber-100/70">{cat.subtitle}</span>
          )}
        </div>
      </div>

      <ul className="divide-y divide-amber-500/10 p-2">
        {cat.items.map((it) => (
          <li
            key={it.id}
            className="group flex items-center justify-between gap-2 rounded-md px-2 py-2.5 transition hover:bg-amber-500/5"
          >
            <div className="flex min-w-0 items-center gap-2">
              {ITEM_ICONS[it.id] && (
                <span className={`shrink-0 ${a.icon}`}>{ITEM_ICONS[it.id]}</span>
              )}
              <div className="min-w-0">
                <div className="font-display text-sm font-semibold tracking-wide text-amber-50 truncate">
                  {it.name}
                </div>
                {it.sub && <div className="text-[10px] tracking-wider text-amber-100/60">{it.sub}</div>}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className={`font-display text-sm font-bold ${a.price}`}>{fmtBRL(it.price)}</span>
              <button
                onClick={() => onAdd(it)}
                aria-label={`Adicionar ${it.name}`}
                className="flex h-7 w-7 items-center justify-center rounded-md border border-amber-500/40 bg-gradient-to-b from-amber-500/30 to-amber-800/30 text-amber-100 transition hover:from-amber-400/50 hover:to-amber-700/50"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {cat.art && (
        <div className="mt-auto flex items-end justify-center px-2 pb-3 pt-1">
          <img
            src={cat.art}
            alt={cat.title}
            loading="lazy"
            className="h-36 w-auto object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.7)]"
          />
        </div>
      )}
    </div>
  );
}

function CartDrawer({
  open, onClose, cart, total, onInc, onDec, onRemove,
}: {
  open: boolean;
  onClose: () => void;
  cart: CartLine[];
  total: number;
  onInc: (id: string) => void;
  onDec: (id: string) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={onClose}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-amber-500/30 bg-background shadow-2xl transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}
        style={{ backgroundImage: "linear-gradient(180deg, oklch(0.14 0.02 50), oklch(0.1 0.015 50))" }}
      >
        <div className="flex items-center justify-between border-b border-amber-500/30 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-amber-300" />
            <h3 className="font-display text-lg font-bold tracking-wider text-amber-100">Carrinho</h3>
          </div>
          <button onClick={onClose} className="rounded-md p-1 text-amber-200 hover:bg-amber-500/10">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
              <ShoppingCart className="mb-3 h-10 w-10 opacity-40" />
              <p className="font-display tracking-wider">Seu carrinho está vazio</p>
              <p className="mt-1 text-xs">Adicione itens da lista para começar.</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.map((l) => (
                <li
                  key={l.id}
                  className="rounded-lg border border-amber-500/20 bg-black/40 p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-display text-sm font-semibold text-amber-50">{l.name}</div>
                      <div className="text-[10px] tracking-wider text-amber-100/60">{l.category}</div>
                    </div>
                    <button
                      onClick={() => onRemove(l.id)}
                      className="text-muted-foreground hover:text-destructive"
                      aria-label="Remover"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1 rounded-md border border-amber-500/30">
                      <button
                        onClick={() => onDec(l.id)}
                        className="flex h-7 w-7 items-center justify-center text-amber-200 hover:bg-amber-500/10"
                        aria-label="Diminuir"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center font-display text-sm text-amber-100">{l.qty}</span>
                      <button
                        onClick={() => onInc(l.id)}
                        className="flex h-7 w-7 items-center justify-center text-amber-200 hover:bg-amber-500/10"
                        aria-label="Aumentar"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-muted-foreground">{fmtBRL(l.price)} x {l.qty}</div>
                      <div className="font-display text-sm font-bold text-amber-300">{fmtBRL(l.price * l.qty)}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-amber-500/30 p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-display text-sm tracking-wider text-amber-100/80">Total</span>
            <span className="text-gold-gradient font-display text-2xl font-black">{fmtBRL(total)}</span>
          </div>
          <button
            disabled={cart.length === 0}
            className="w-full rounded-md border border-amber-400/60 bg-gradient-to-b from-amber-500 to-amber-700 px-4 py-3 font-display text-sm font-bold tracking-widest text-black shadow-lg transition hover:from-amber-400 hover:to-amber-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            FINALIZAR COMPRA
          </button>
          <p className="mt-2 text-center text-[10px] tracking-wider text-muted-foreground">
            Pagamento 100% seguro • Entrega rápida
          </p>
        </div>
      </aside>
    </>
  );
}
