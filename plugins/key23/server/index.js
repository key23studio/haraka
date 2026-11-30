// KEY23 for Claude: runs the connector of the KEY23 installed on this computer.
const fs = require('fs');
const os = require('os');
const path = require('path');
// The folder chosen in Claude, else where KEY23 is usually put: a copy taken
// with git, the installed program on Windows (its own folder), the Mac app
// (inside Haraka.app; the owner, 30-11: the plugin looked only for a KEY23
// folder, so on a Mac it never found the app). A chosen Haraka.app is looked
// inside too.
const APP = ['Contents', 'Resources', 'app'];
const chosen = process.env.KEY23_DIR ? [process.env.KEY23_DIR, path.join(process.env.KEY23_DIR, ...APP)] : [];
const places = [...chosen, path.join(os.homedir(), 'KEY23'), 'C:\\KEY23', path.join(os.homedir(), 'Desktop', 'KEY23'),
  ...(process.env.LOCALAPPDATA ? [path.join(process.env.LOCALAPPDATA, 'Programs', 'Haraka')] : []),
  path.join('/Applications', 'Haraka.app', ...APP), path.join(os.homedir(), 'Applications', 'Haraka.app', ...APP)];
const dir = places.find((d) => fs.existsSync(path.join(d, 'mcp', 'server.js')));
if (!dir) {
  // Said plainly (the owner, 21-11, on a Mac: only «KEY23 couldn't start»): this
  // extension joins Claude to the KEY23 program on this same computer; it is
  // not the program, and it can't reach the web version.
  console.error('KEY23 not found on this computer (looked in: ' + places.join(', ') + '). This extension connects Claude to the KEY23 (Haraka) program installed on this same computer; it is not the program itself, and it cannot reach the web version. Install KEY23 first (on a Mac: Haraka in Applications, opened once), then in Claude open Settings, Extensions, KEY23, Configure, and choose its folder (the one that holds start-studio, or Haraka.app).');
  process.exit(1);
}
require(path.join(dir, 'mcp', 'server.js'));
