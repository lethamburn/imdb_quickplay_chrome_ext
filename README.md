# IMDb QuickPlay

Chrome extension that puts a floating button on IMDb title pages to open them on PlayIMDb. That's it.

## Install

1. Clone the repo
2. Go to `chrome://extensions/` and enable Developer mode
3. Click "Load unpacked" and point it to the folder

Works on Edge and Brave too.

## How it works

Swaps the domain on the current URL and opens it in a new tab:

```
https://www.imdb.com/title/tt1234567/
https://www.playimdb.com/title/tt1234567/
```

Content script only runs on `imdb.com/title/*`. No background scripts, no extra permissions, no data collected.

## License

[MIT](LICENSE)
