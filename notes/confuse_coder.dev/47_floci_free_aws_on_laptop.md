# Floci: AWS practice apne laptop pe, free
*@confuse__coder.dev · DEV 47 · Reel: AWS tumhare laptop pe*

---

## 1. Idea in one line
Floci ek free, open-source tool hai jo AWS jaisi services tumhare laptop pe chalata hai. Isme AWS account, card ya bill kuch nahi lagta.

## 2. Ye kya hai, kya nahi
- **Hai:** practice aur testing ke liye. Wahi AWS commands aur SDK chalte hain, bas address `http://localhost:4566` hota hai.
- **Nahi hai:** asli AWS. Isme banaya kuch bhi internet pe live nahi hota. Asli app AWS pe hi deploy karni padegi.

## 3. Setup (Windows, bina Docker)
1. [Floci releases](https://github.com/floci-io/floci/releases) se `floci-aws-windows-amd64.exe` download karo (~310 MB).
2. Use double-click karke ya terminal se chalao. Window khuli rakho.
3. Browser mein `http://localhost:4566/` kholo. **Ready** dikhe toh Floci chal raha hai.
4. [AWS CLI v2](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) install karo.
5. Naye PowerShell mein ye chalao:

```powershell
$env:AWS_ENDPOINT_URL="http://localhost:4566"
$env:AWS_DEFAULT_REGION="us-east-1"
$env:AWS_ACCESS_KEY_ID="test"
$env:AWS_SECRET_ACCESS_KEY="test"
```

Keys sach mein `test` hi hain. Apni asli AWS keys yahan mat daalna.

Mac ya Linux par Docker ho toh `docker run -p 4566:4566 floci/floci:latest` bhi chalta hai.

## 4. Pehle commands
```powershell
aws s3 mb s3://my-first-bucket
"hello" | Out-File notes.txt
aws s3 cp notes.txt s3://my-first-bucket/
aws s3 ls s3://my-first-bucket/
```

## 5. Teen practice tasks
1. **S3:** ek bucket banao, 3 files upload karo, ek delete karo, phir `ls` se check karo.
2. **DynamoDB:** `students` table banao (key `id`), 3 students daalo, phir `get-item` se ek nikaalo.
   ```powershell
   aws dynamodb create-table --table-name students --attribute-definitions AttributeName=id,AttributeType=S --key-schema AttributeName=id,KeyType=HASH --billing-mode PAY_PER_REQUEST
   ```
3. **SQS:** `orders` queue banao, 2 messages bhejo, ek receive karke delete karo. Dekho doosra abhi bhi queue mein hai.

Python seekh rahe ho? `boto3` mein `endpoint_url="http://localhost:4566"` do, baaki code same rahega.

## 6. Dhyan rakho
- **Band karte hi data gayab.** Default mein sab memory mein rehta hai. Save rakhna hai toh Floci chalane se pehle `$env:FLOCI_STORAGE_MODE="hybrid"` set karo.
- **Docker ke bina:** S3, DynamoDB, SQS, SNS, IAM, Secrets Manager jaise services chal jaate hain. Lambda chalana, EC2, RDS aur Floci ka poora web console Docker maangte hain.
- Agar koi command "security token invalid" bole, toh woh asli AWS pe chali gayi. Check karo `AWS_ENDPOINT_URL` set hai aur AWS CLI v2 use ho raha hai.

## 7. Interview ke liye
Local emulator pe sab chal gaya, matlab asli AWS pe bhi chalega, aisa zaroori nahi. Asli AWS mein permissions (IAM), limits aur bill hote hain. Ye line bolo: "Maine local pe practice ki, aur asli AWS free tier pe ek chhota deploy karke check kiya."

## 8. Sources
17 December 2026 ko is laptop pe Floci 2.7.0 chala kar check kiya.

- [Floci GitHub](https://github.com/floci-io/floci)
- [Installation docs](https://github.com/floci-io/floci/blob/main/docs/getting-started/installation.md)
- [Storage modes](https://github.com/floci-io/floci/blob/main/docs/configuration/storage.md)
