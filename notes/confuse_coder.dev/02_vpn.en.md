# How does a VPN actually work?
*@confuse__coder.dev · DEV 02*

---

## 1. What is the problem?
You're connected to a cafe's **free WiFi**. Most websites use **HTTPS**, so the page content is encrypted.
But the **label on the outside** of the parcel is still visible:

| Who is watching | What they can see (without a VPN) |
|---|---|
| WiFi router / cafe network | Which site (domain, from DNS/SNI), when, how much data |
| ISP (Internet Service Provider) | The same: domain, time, data size, your IP |
| Website | Your IP address → approximate location |

HTTPS hides the **content**, not the **metadata**.

---

## 2. The concept in simple words
**VPN = Virtual Private Network.** Your device wraps the whole parcel (address included) in **one more layer of encryption**,
and sends it through a **tunnel** to a **VPN server**. From there the server forwards the parcel to the website, with **its own IP**.

- **Encryption** = the lock
- **Tunnel / encapsulation** = a new parcel around the parcel, whose address is just "VPN server"
- **VPN server** = the new sender address (a new IP, a new apparent location)

---

## 3. What's inside the parcel (encapsulation)
```
Without VPN:
[ IP header: your IP → youtube.com ] [ HTTPS encrypted data ]

With VPN:
[ IP header: your IP → VPN server ] [ VPN encryption ( IP header: → youtube.com | HTTPS data ) ]
```

| Part | Who can see it |
|---|---|
| Outer header (you → VPN server) | ISP, WiFi |
| Inner header (→ youtube.com) | Only the VPN server |
| HTTPS data | Only you + the website |

---

## 4. The full flow
```
Laptop ──(VPN encryption)──▶ Router ──▶ ISP ──▶ VPN SERVER (Netherlands)
                                           │ opens the tunnel
                                           │ puts on its own IP
                                           ▼
                                        WEBSITE  (thinks: "the user is in the Netherlands")
Reply: Website ──▶ VPN server ──(tunnel)──▶ your laptop
```
What does the ISP see? "This person is connected to a VPN server, this much data, at this time." That's all.

---

## 5. Real code: your own VPN (WireGuard config)
```ini
[Interface]
PrivateKey = <your-private-key>
Address    = 10.0.0.2/32
DNS        = 1.1.1.1            # DNS inside the tunnel too, otherwise a DNS leak

[Peer]
PublicKey  = <server-public-key>
Endpoint   = vpn.example.com:51820   # this is all the ISP will see
AllowedIPs = 0.0.0.0/0, ::/0          # all traffic through the tunnel
```
`AllowedIPs = 0.0.0.0/0` means a **full tunnel**. If you list only some IPs, it's a **split tunnel**: the rest of the traffic goes straight through the ISP.

---

## 6. Interview / real-life gotchas
1. **VPN = anonymous?** No. The other end of the tunnel belongs to the **VPN company**. What the ISP could see (domains, times), the VPN company can now see. HTTPS content still stays locked.
2. **Logged in = recognised.** Google login, cookies, browser fingerprinting: changing your IP doesn't hide your identity.
3. **DNS leak:** if DNS queries go outside the tunnel to the ISP's DNS, the sites you visit are still visible.
4. **India: CERT-In Directions (28 April 2022).** VPN service providers must keep subscriber details (validated name, contact number, address, allotted IP, service period, purpose) for **5 years or more** (even after cancellation). These are **identity records**, not the full browsing history. After this, some big VPNs removed their physical servers from India.
5. **VPN vs Proxy vs Tor:**
   | | Encryption | Who can see |
   |---|---|---|
   | Proxy | Often none | The proxy + ISP |
   | VPN | Yes (device → server) | The VPN company |
   | Tor | 3 layers, 3 relays | No single relay knows the whole path (but slow) |

---

## 7. One-line summary
**A VPN doesn't make you vanish; it just shifts your trust from the ISP to the VPN company.** It's useful on public WiFi; choose the company carefully.

Follow **@confuse__coder.dev**: repos, AI tools, how tech works.
