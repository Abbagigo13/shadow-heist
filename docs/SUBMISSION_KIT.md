# Shadow Heist: submission kit (deadline December 14, 23:59 AOE)

## Read first: form rules
- One submission per email, and it **cannot be edited** after you send it. Finish everything below first.
- The project name must not contain "Zama". "Shadow Heist" is fine.
- The app and the README must show this line (both now do): **This project is not audited, endorsed or operated by Zama. Use at your own risk.**
- Needed: smart contract + frontend code (GitHub), a working demo site, a 3-minute video where you speak yourself (no AI video or voice), and a thread or article on X.

## Checklist
- [ ] Vercel has `VITE_SHADOW_HEIST_ADDRESS=0xf107Eb78AC34a4D51493425Af7473d1B29c9053C` and `VITE_WALLETCONNECT_PROJECT_ID`, and the latest `main` is deployed.
- [ ] Play one full two-wallet match on the live site (see the run sheet). Save the Etherscan links.
- [ ] Add those links to the README under a "Verified on Sepolia" heading.
- [ ] Record the video, upload it (YouTube unlisted works), and test the link in a private window.
- [ ] Post the X thread (it works on a free account, see below).
- [ ] Fill in the form (answers below) and submit once.

## Run sheet: one verified match (do this before recording)
1. Use two wallets with Sepolia ETH (a second browser profile works for wallet two).
2. Wallet one: connect, press "Get 20 test cUSDT", create a vault with a **1 cUSDT** stake and wallet two as the invited rival.
3. Wallet two: connect, press "Get 20 test cUSDT", join with the match ID.
4. Play three rounds, then press "Send payout".
5. Copy from Sepolia Etherscan: the create, join, one `submitAction`, one `resolveRound`, and the payout transactions. The `submitAction` input is a ciphertext, which is the proof the move is hidden.

## Video script (about 3 minutes, you on camera and speaking)
Record screen plus a small webcam bubble (OBS or Loom). Speak in your own words; this is a guide.

**0:00 to 0:20, hook (on camera)**
"Every move on a public blockchain is visible. If I play rock-paper-scissors onchain, my rival can read my move and beat me. Shadow Heist fixes that: your move is encrypted, and nobody ever sees it."

**0:20 to 0:50, the game (screen: landing and lobby)**
Show the lobby. "Two players, three moves: Steal beats Scout, Guard beats Steal, Scout beats Guard. Best of three, with a random heist event each round. I can invite one specific wallet and stake confidential cUSDT."

**0:50 to 2:00, live demo on Sepolia (screen: both wallets side by side)**
Create the vault with a stake, join with the second wallet, seal a move. Say: "My move is encrypted in the browser before it leaves, so this transaction only contains ciphertext." Open the `submitAction` transaction on Etherscan and point at the encrypted input. Resolve the round and show the reveal.

**2:00 to 2:30, why confidentiality matters (screen: docs page or Etherscan)**
"Only the outcome, the points and the random event are published. The contract compares both moves while they are still encrypted. There is no reveal step, so a losing player cannot stall by refusing to reveal. The random event is drawn on-chain after both moves are locked, so nobody can steer it and anyone can check it."

**2:30 to 2:50, stakes and fairness (screen: match complete card)**
Show the final card and "Send payout". "Winner takes the pot, a draw refunds both, a player who walks away forfeits after 30 minutes. Balances and payouts stay encrypted."

**2:50 to 3:00, close (on camera)**
"Code, 41 contract tests, docs and the live demo are linked. This is Shadow Heist. Thank you."

Tips: keep it under 3:00, zoom the browser to 125%, hide your bookmarks bar and tabs, and do a dry run first.

## X thread (free accounts can post threads; only long single posts and articles need Premium)
Post each one as a reply to the previous. Attach the video or a screenshot to post 1. Each post is under 280 characters (a link counts as 23). The form requires the **first post** (or your video post) to tag **@zama** and use **#ZamaDeveloperProgram**. Post 1 already does.

**Post 1** (260 characters)

1/ Shadow Heist: a two-player strategy game where your move is encrypted in your browser before it leaves. Nobody can see it, not your rival, not the chain, not an explorer.

Built on @zama for #ZamaDeveloperProgram

Play: https://shadow-heist-seven.vercel.app

**Post 2** (272 characters)

2/ The game: Steal, Guard or Scout. Steal beats Scout, Guard beats Steal, Scout beats Guard. Best of three rounds, with a random heist event each round that changes what a win is worth.

On a normal chain the second player just watches your move and counters it. Not here.

**Post 3** (235 characters)

3/ How it works: your move is encrypted with Zama's FHE and sent as a ciphertext. The smart contract compares both moves while they are still encrypted and publishes only who won, the points and the event. Your move is never published.

**Post 4** (216 characters)

4/ Why not a commit-reveal hash? With a hash you must reveal later, and a losing player can refuse to. Here nobody reveals anything. The contract computes the winner on encrypted data, so no one can stall the result.

**Post 5** (190 characters)

5/ Fair randomness: the heist event is drawn on-chain with encrypted random numbers after both moves are locked. Neither player can steer it, and the result is public so anyone can check it.

**Post 6** (206 characters)

6/ You can also invite one specific wallet, and stake confidential cUSDT (ERC-7984). The winner takes the pot, a draw refunds both, and a player who walks away forfeits. Balances and payouts stay encrypted.

**Post 7** (239 characters)

7/ Code, 41 contract tests and docs: https://github.com/Abbagigo13/shadow-heist
Contract on Sepolia: 0xf107Eb78AC34a4D51493425Af7473d1B29c9053C

Testnet only. This project is not audited, endorsed or operated by Zama. Use at your own risk.

## Form answers (adapt in your own words)
**Project name:** Shadow Heist

**One-line pitch:** A two-player strategy game where every move is encrypted end to end, so nobody can read, copy or counter it, and the winner is computed on encrypted data.

**What stays encrypted and why it matters:** Each player's move (Steal, Guard or Scout) is encrypted in the browser and never published, and confidential cUSDT stakes and payouts are encrypted. If moves were public, the second player could always counter-pick and the game would break. Public after each round: only the outcome, points and event.

**Fairness:** The heist event is drawn on-chain with encrypted random numbers after both moves are locked, so neither player can influence it, and it is public so anyone can verify. Moves outside the legal range are clamped to Scout, so a custom transaction cannot create an unbeatable move. A player who goes silent for 30 minutes forfeits, and stakes are never at risk beyond the smaller of the two that actually arrived.

**Honest limits:** The winner plus your own move reveals the rival's move to you (closed three-move cycle); outsiders learn neither. Addresses, timing, vault settings and the stake size are public. The stake token on Sepolia is a mock. The contract is tested but not audited.

**Links:**
- Demo: https://shadow-heist-seven.vercel.app
- Code: https://github.com/Abbagigo13/shadow-heist
- Contract (Sepolia): https://sepolia.etherscan.io/address/0xf107Eb78AC34a4D51493425Af7473d1B29c9053C
- Docs: https://shadow-heist-seven.vercel.app/#docs
- Video: (your link)
- X thread: (your link)
