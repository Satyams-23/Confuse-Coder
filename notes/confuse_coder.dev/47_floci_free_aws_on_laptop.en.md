# Floci: free AWS practice on your own laptop
*@confuse__coder.dev · DEV 47 · Reel: AWS on your laptop*

---

## 1. Idea in one line
Floci is a free, open-source tool that runs AWS-like services on your laptop. You don't need an AWS account, a card or a bill.

## 2. What it is, and what it isn't
- **It is:** a place to practise and test. The same AWS commands and SDKs work; only the address changes to `http://localhost:4566`.
- **It isn't:** real AWS. Nothing you build here goes live on the internet. A real app still has to be deployed on AWS.

## 3. Setup (Windows, no Docker)
1. Download `floci-aws-windows-amd64.exe` (~310 MB) from [Floci releases](https://github.com/floci-io/floci/releases).
2. Run it with a double-click or from a terminal. Keep the window open.
3. Open `http://localhost:4566/` in a browser. If you see **Ready**, Floci is running.
4. Install [AWS CLI v2](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html).
5. In a new PowerShell window, run:

```powershell
$env:AWS_ENDPOINT_URL="http://localhost:4566"
$env:AWS_DEFAULT_REGION="us-east-1"
$env:AWS_ACCESS_KEY_ID="test"
$env:AWS_SECRET_ACCESS_KEY="test"
```

The keys really are just `test`. Never put your real AWS keys here.

On Mac or Linux with Docker, `docker run -p 4566:4566 floci/floci:latest` works too.

## 4. First commands
```powershell
aws s3 mb s3://my-first-bucket
"hello" | Out-File notes.txt
aws s3 cp notes.txt s3://my-first-bucket/
aws s3 ls s3://my-first-bucket/
```

## 5. Three practice tasks
1. **S3:** create a bucket, upload 3 files, delete one, then check with `ls`.
2. **DynamoDB:** create a `students` table (key `id`), add 3 students, then fetch one with `get-item`.
   ```powershell
   aws dynamodb create-table --table-name students --attribute-definitions AttributeName=id,AttributeType=S --key-schema AttributeName=id,KeyType=HASH --billing-mode PAY_PER_REQUEST
   ```
3. **SQS:** create an `orders` queue, send 2 messages, receive one and delete it. Check that the other is still in the queue.

Learning Python? In `boto3`, pass `endpoint_url="http://localhost:4566"` and the rest of your code stays the same.

## 6. Watch out
- **Data is gone when you close it.** By default everything lives in memory. To keep it, set `$env:FLOCI_STORAGE_MODE="hybrid"` before starting Floci.
- **Without Docker:** services like S3, DynamoDB, SQS, SNS, IAM and Secrets Manager work. Running Lambda, EC2, RDS and Floci's full web console need Docker.
- If a command says "security token invalid", it went to real AWS. Check that `AWS_ENDPOINT_URL` is set and that you are using AWS CLI v2.

## 7. For interviews
Working on a local emulator doesn't prove it will work on real AWS. Real AWS has permissions (IAM), limits and a bill. Say this: "I practised locally, then checked with a small deploy on the real AWS free tier."

## 8. Sources
Checked on 17 December 2026 by running Floci 2.7.0 on this laptop.

- [Floci GitHub](https://github.com/floci-io/floci)
- [Installation docs](https://github.com/floci-io/floci/blob/main/docs/getting-started/installation.md)
- [Storage modes](https://github.com/floci-io/floci/blob/main/docs/configuration/storage.md)
