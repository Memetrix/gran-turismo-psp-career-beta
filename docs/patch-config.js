// One entry per patch of the beta: from Career 1.2 ('release') and from the unmodified disc ('original'). The worker counts the
// CRC32 of the chosen file and lets it decide. A patch is cut into parts under GitHub's 100 MB limit; patchBytes and
// patchSha256 are those of the whole file on the release page. The page sends no file from the release: it has no CORS.
const CAREER_PATCHES = Object.freeze([
  Object.freeze({
    region: 'USA',
    version: '1.3 beta 16',
    from: 'release',
    inputBytes: 1152876544,
    inputs: { '5C3DC3FA': 'Career 1.2 ISO (USA)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta16-USA-from-1.2.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta16-USA-from-1.2.xdelta.part2', bytes: 53048787 }
    ],
    patchBytes: 128048787,
    patchSha256: 'c50ea2fb6526a1275ddeaa2faf4f73572fabb9053ca87053d2a939d017df7791',
    outputName: 'GT-PSP-Career-1.3-beta16-USA.iso',
    outputBytes: 1246822400,
    outputCrc32: 'F6417281'
  }),
  Object.freeze({
    region: 'USA',
    version: '1.3 beta 16',
    from: 'original',
    inputBytes: 1097826304,
    inputs: { '9613AC93': 'USA UMD v1.00', '1EADB6B4': 'USA UMD v2.00', '71DCC467': 'USA v2.00' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta16-USA-from-original.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta16-USA-from-original.xdelta.part2', bytes: 70905566 }
    ],
    patchBytes: 145905566,
    patchSha256: 'ab06f94f037ebafe60a36bf9c19d7c1573556ebb05e82e5459c2261785287c8c',
    outputName: 'GT-PSP-Career-1.3-beta16-USA.iso',
    outputBytes: 1246822400,
    outputCrc32: 'F6417281'
  }),
  Object.freeze({
    region: 'Europe',
    version: '1.3 beta 16',
    from: 'release',
    inputBytes: 1237614592,
    inputs: { '8B6C0FA2': 'Career 1.2 ISO (Europe)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta16-Europe-from-1.2.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta16-Europe-from-1.2.xdelta.part2', bytes: 61697662 }
    ],
    patchBytes: 136697662,
    patchSha256: '38d0bbbcb005563286b703b558a11b47f7395b0bd7cc14064397aec4b1308a80',
    outputName: 'GT-PSP-Career-1.3-beta16-Europe.iso',
    outputBytes: 1341259776,
    outputCrc32: 'BA9F8C53'
  }),
  Object.freeze({
    region: 'Europe',
    version: '1.3 beta 16',
    from: 'original',
    inputBytes: 1177026560,
    inputs: { 'DA79C7C1': 'Europe UMD v2.00' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta16-Europe-from-original.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta16-Europe-from-original.xdelta.part2', bytes: 69377497 }
    ],
    patchBytes: 144377497,
    patchSha256: '7c414b10677f2a138b31dd44038c2fb54b27976548514e6885cdceecfaa50d17',
    outputName: 'GT-PSP-Career-1.3-beta16-Europe.iso',
    outputBytes: 1341259776,
    outputCrc32: 'BA9F8C53'
  })
]);

// Earlier career ISOs the page recognises: the beta is made from 1.2 or from the original disc.
const CAREER_OLD_RELEASES = Object.freeze([
  Object.freeze({ region: 'USA', version: '1.0.0', bytes: 1132199936, crc32: '5FCB3D96' }),
  Object.freeze({ region: 'USA', version: '1.1', bytes: 1137475584, crc32: 'A034807E' }),
  Object.freeze({ region: 'USA', version: '1.1.1', bytes: 1137475584, crc32: '709DCC77' }),
  Object.freeze({ region: 'Europe', version: '1.1.1', bytes: 1222475776, crc32: 'DE8DDC32' })
]);

// The discs the patches are made for: iso-info.js reads the ID from the selected file.
const CAREER_DISCS = Object.freeze({ UCUS98632: 'USA', UCES01245: 'Europe' });
