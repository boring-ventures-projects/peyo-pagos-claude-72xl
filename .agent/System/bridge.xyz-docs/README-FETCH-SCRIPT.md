# Bridge API Documentation Fetcher

## Overview

This script automatically fetches all Bridge API documentation from the URLs listed in `bridge-api-endpoints-extracted.json` and saves them as `.md` files in the appropriate folder structure.

## Usage

### Run the script:

```bash
node .agent/System/bridge.xyz-docs/fetch-all-docs.js
```

Or from the script directory:

```bash
cd .agent/System/bridge.xyz-docs/
node fetch-all-docs.js
```

## Features

✅ **Smart Skipping**: Automatically skips files that already exist (won't re-download)

✅ **Error Handling**: Creates error files for failed fetches (404s, network errors, etc.) so you can review them later

✅ **Progress Tracking**: Shows real-time progress with colored output (X/Y completed)

✅ **Comprehensive Logging**: All actions are logged to `fetch-log.txt`

✅ **Rate Limiting**: 500ms delay between requests to avoid overwhelming the server

✅ **Organized Output**: Files are organized by category folders

✅ **Summary Table**: Displays a breakdown of results by category at the end

## Output Structure

Files are saved to:
```
.agent/System/bridge.xyz-docs/
  ├── customers/
  │   ├── create-a-customer.md
  │   ├── get-all-customers.md
  │   └── ...
  ├── external-accounts/
  │   ├── create-a-new-external-account.md
  │   └── ...
  ├── transfers/
  └── ...
```

## Console Output

The script provides colored console output:
- 🟢 **Green** = Successfully downloaded
- 🟡 **Yellow** = Skipped (file already exists)
- 🔴 **Red** = Error (404 or other errors)
- 🔵 **Cyan** = Info messages

### Example Output:

```
========================================
Bridge API Documentation Fetcher
========================================

[ℹ️ INFO] Found 87 endpoints across 16 categories

Category: customers
Folder: customers
Endpoints: 7

[1/87] Fetching customers/create-a-customer.md...
✅ SUCCESS [1/87] customers/create-a-customer.md - HTTP 200
⏭️  SKIPPED [2/87] customers/get-all-customers.md - File already exists
❌ ERROR 404 [3/87] customers/some-endpoint.md - URL: https://...

...

========================================
SUMMARY
========================================

Overall Statistics:
  Total endpoints processed: 87
  ✅ Successfully downloaded: 75
  ⏭️  Skipped (already existed): 10
  ❌ Errors (404s): 2
  ❌ Other errors: 0

Breakdown by Category:
┌─────────────────────────────────┬───────┬─────────┬─────────┬────────┬────────┐
│ Category                        │ Total │ Success │ Skipped │ 404s   │ Errors │
├─────────────────────────────────┼───────┼─────────┼─────────┼────────┼────────┤
│ customers                       │     7 │       5 │       2 │      0 │      0 │
│ external accounts               │     4 │       4 │       0 │      0 │      0 │
...
```

## Error Files

When a fetch fails (404, network error, etc.), the script creates an error file with diagnostic information:

```markdown
# ERROR: 404

**Attempted URL:** https://apidocs.bridge.xyz/api-reference/category/endpoint.md
**Date:** 2025-10-12T10:30:00.000Z
**Error Message:** Not Found

---

**Note:** This endpoint documentation could not be fetched.
Please verify the URL manually.

**Endpoint Details:**
- Name: Some Endpoint Name
- Method: GET
- Path: /api/path
- Category: category-name
```

This allows you to:
1. Quickly identify which endpoints failed
2. Review the error details
3. Manually fix or verify the URL
4. Re-run the script (it will skip successful ones and retry failed ones after you delete the error file)

## Log File

All actions are logged to `fetch-log.txt` in the same directory. This includes:
- Timestamp when script started
- All fetches with their results
- Summary statistics
- Timestamp when script completed

## Dependencies

The script uses **only built-in Node.js modules**:
- `fs` - File system operations
- `https` - HTTP requests
- `path` - Path operations

**No external packages required!** Just Node.js v12+ is needed.

## Tips

### Re-running the script

You can safely re-run the script multiple times. It will:
- Skip files that already exist
- Only fetch new or failed endpoints
- Update the log file with each run

### Retrying failed fetches

If some endpoints failed (404s or errors):
1. Review the error files created
2. Delete the error files you want to retry
3. Re-run the script

### Force re-download

If you want to force re-download a specific file:
1. Delete the `.md` file
2. Re-run the script

If you want to force re-download everything:
1. Delete all `.md` files (keep the category folders)
2. Re-run the script

## Troubleshooting

### Script doesn't run
- Make sure you have Node.js installed: `node --version`
- Make sure you're in the correct directory
- Check that `bridge-api-endpoints-extracted.json` exists

### Network errors
- Check your internet connection
- The script has built-in retry for redirects
- 500ms delay between requests should prevent rate limiting

### Permission errors
- Make sure you have write permissions in the directory
- On Unix systems, you can make it executable: `chmod +x fetch-all-docs.js`

## Author Notes

This script is designed to be:
- **Robust**: Handles errors gracefully
- **Transparent**: Comprehensive logging and colored output
- **Safe**: Never overwrites existing files
- **Efficient**: Rate-limited to be server-friendly
- **Maintainable**: Well-commented and easy to understand

