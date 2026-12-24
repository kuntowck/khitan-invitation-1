import { Reveal } from "@/components/shared/motion";
import { CopyButton } from "@/components/shared/copy-button";
import { formatAccountNumber, invitation } from "@/lib/invitation";

export function Gifts() {
  const { accounts } = invitation.gifts;
  return (
    <section
      className="bg-sand/65 px-7 pb-16 pt-14"
      aria-labelledby="gifts-title"
    >
      <Reveal className="text-center">
        <h2 id="gifts-title" className="mt-3 font-display text-[45px]">
          Tanda Kasih
        </h2>
        <p className="mx-auto mt-3 max-w-[270px] text-[11px] leading-[1.9] text-taupe">
          Doa dan kehadiran Anda sudah menjadi hadiah terindah bagi kami. Jika berkenan berbagi tanda kasih, dapat melalui:
        </p>
      </Reveal>
      <div className="mt-8 space-y-4">
        {accounts.map((account) => (
          <Reveal key={account.accountNumber}>
            <div className="soft-card p-5">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Transfer bank</span>
                <span className="font-mono text-[11px] text-taupe">
                  {account.bankName}
                </span>
              </div>
              <div className="mt-5 font-mono text-[clamp(26px,8vw,31px)] tracking-wide">
                {formatAccountNumber(account.accountNumber)}
              </div>
              <div className="mt-1 text-[11px] text-taupe font-mono">
                a.n. {account.accountName}
              </div>
              <div className="hairline my-5" />
              <CopyButton
                value={account.accountNumber}
              />
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="mt-5 text-center font-script text-[22px] text-script">
          Kebaikan Anda sangat berarti bagi kami.
        </p>
      </Reveal>
    </section>
  );
}
