import { Reveal } from "@/components/shared/motion";
import { CopyButton } from "@/components/shared/copy-button";
import { formatAccountNumber, invitation } from "@/lib/invitation";

export function Gifts() {
  const { accounts, delivery } = invitation.gifts;
  return (
    <section
      className="bg-sand/65 px-7 pb-16 pt-14"
      aria-labelledby="gifts-title"
    >
      <Reveal className="text-center">
        <div className="eyebrow">06 — A thoughtful gesture</div>
        <h2 id="gifts-title" className="mt-3 font-display text-[45px]">
          Tanda Kasih
        </h2>
        <p className="mx-auto mt-3 max-w-[270px] text-[11px] leading-[1.9] text-taupe">
          Doa dan kehadiran Anda adalah hadiah terindah. Namun, bila ingin
          berbagi tanda kasih, dapat melalui:
        </p>
      </Reveal>
      <div className="mt-8 space-y-4">
        {accounts.map((account) => (
          <Reveal key={account.accountNumber}>
            <div className="soft-card p-5">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Bank transfer</span>
                <span className="font-mono text-[9px] text-taupe">
                  {account.bankName}
                </span>
              </div>
              <div className="mt-5 font-display text-[clamp(26px,8vw,31px)] tracking-wide">
                {formatAccountNumber(account.accountNumber)}
              </div>
              <div className="mt-1 text-[10px] text-taupe">
                a.n. {account.accountName}
              </div>
              <div className="hairline my-5" />
              <CopyButton
                value={account.accountNumber}
                label="Salin nomor rekening"
              />
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-4 rounded-card border border-espresso/15 p-5">
        <div className="eyebrow">Send a gift</div>
        <h3 className="mt-2 font-display text-[27px]">Alamat Kirim Hadiah</h3>
        <p className="mt-3 text-[11px] leading-[1.9] text-taupe">
          <span className="font-semibold text-espresso">
            {delivery.recipient}
          </span>
          {delivery.lines.map((line) => (
            <span key={line}>
              <br />
              {line}
            </span>
          ))}
        </p>
        <div className="mt-5">
          <CopyButton value={delivery.copyText} label="Salin alamat" />
        </div>
      </Reveal>
      <Reveal>
        <p className="mt-5 text-center font-script text-[22px] text-script">
          Your kindness means the world.
        </p>
      </Reveal>
    </section>
  );
}
