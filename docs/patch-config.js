// One entry per patch of the beta: from Career 1.2, beta 17 and beta 19 ('release') and from the unmodified disc ('original'). The worker counts the
// CRC32 of the chosen file and lets it decide. A patch is cut into parts under GitHub's 100 MB limit; patchBytes and
// patchSha256 are those of the whole file on the release page. The page sends no file from the release: it has no CORS.
const CAREER_PATCHES = Object.freeze([
  Object.freeze({
    region: 'USA',
    version: '1.3 beta 19.1',
    from: 'release',
    label: 'beta 19 ',
    inputBytes: 1270480896,
    inputs: { '1D5AFC85': 'Career 1.3 beta 19 ISO (USA)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-USA-from-beta19.xdelta.part1', bytes: 31141677 }
    ],
    patchBytes: 31141677,
    patchSha256: '6777b246791d66522c42fbaedb58ae389da471e45e9efffb81c548e211868cb4',
    outputName: 'GT-PSP-Career-1.3-beta19.1-USA.iso',
    outputBytes: 1270480896,
    outputCrc32: '221D015C'
  }),
  Object.freeze({
    region: 'USA',
    version: '1.3 beta 19.1',
    from: 'release',
    inputBytes: 1152876544,
    inputs: { '5C3DC3FA': 'Career 1.2 ISO (USA)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-USA-from-1.2.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-USA-from-1.2.xdelta.part2', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-USA-from-1.2.xdelta.part3', bytes: 6737916 }
    ],
    patchBytes: 156737916,
    patchSha256: 'ff08635cacbd910444a1fe1f40a30285ff27e0e732145f9c544887219751bc90',
    outputName: 'GT-PSP-Career-1.3-beta19.1-USA.iso',
    outputBytes: 1270480896,
    outputCrc32: '221D015C'
  }),
  Object.freeze({
    region: 'USA',
    version: '1.3 beta 19.1',
    from: 'original',
    inputBytes: 1097826304,
    inputs: { '9613AC93': 'USA UMD v1.00', '1EADB6B4': 'USA UMD v2.00', '71DCC467': 'USA v2.00' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-USA-from-original.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-USA-from-original.xdelta.part2', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-USA-from-original.xdelta.part3', bytes: 21237313 }
    ],
    patchBytes: 171237313,
    patchSha256: '70efa8c3665f68cc15ef61a1ef8f656a787ae467e5454441d0a1c9bce434a5f6',
    outputName: 'GT-PSP-Career-1.3-beta19.1-USA.iso',
    outputBytes: 1270480896,
    outputCrc32: '221D015C'
  }),
  Object.freeze({
    region: 'USA',
    version: '1.3 beta 19.1',
    from: 'release',
    label: 'beta 17 ',
    inputBytes: 1260650496,
    inputs: { '83B89579': 'Career 1.3 beta 17 ISO (USA)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-USA-from-beta17.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-USA-from-beta17.xdelta.part2', bytes: 61799133 }
    ],
    patchBytes: 136799133,
    patchSha256: '05815755027d91ec77fa68df13a71a6e907c2ccf67dbc7ef8aa3f31037668031',
    outputName: 'GT-PSP-Career-1.3-beta19.1-USA.iso',
    outputBytes: 1270480896,
    outputCrc32: '221D015C'
  }),
  Object.freeze({
    region: 'Europe',
    version: '1.3 beta 19.1',
    from: 'release',
    label: 'beta 19 ',
    inputBytes: 1358168064,
    inputs: { '2CAF3B1B': 'Career 1.3 beta 19 ISO (Europe)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-Europe-from-beta19.xdelta.part1', bytes: 31142233 }
    ],
    patchBytes: 31142233,
    patchSha256: '74d6a2e639a22296614cfcee3fa1cef4c5927bca817d749b940c49ab1bf783af',
    outputName: 'GT-PSP-Career-1.3-beta19.1-Europe.iso',
    outputBytes: 1358168064,
    outputCrc32: 'C4A0DBF0'
  }),
  Object.freeze({
    region: 'Europe',
    version: '1.3 beta 19.1',
    from: 'release',
    inputBytes: 1237614592,
    inputs: { '8B6C0FA2': 'Career 1.2 ISO (Europe)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-Europe-from-1.2.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-Europe-from-1.2.xdelta.part2', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-Europe-from-1.2.xdelta.part3', bytes: 8552897 }
    ],
    patchBytes: 158552897,
    patchSha256: 'be97610c6ae05b4c2423271510eb08829b75b1741fcd8a21c5c2f50d1e4d7b9b',
    outputName: 'GT-PSP-Career-1.3-beta19.1-Europe.iso',
    outputBytes: 1358168064,
    outputCrc32: 'C4A0DBF0'
  }),
  Object.freeze({
    region: 'Europe',
    version: '1.3 beta 19.1',
    from: 'original',
    inputBytes: 1177026560,
    inputs: { 'DA79C7C1': 'Europe UMD v2.00' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-Europe-from-original.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-Europe-from-original.xdelta.part2', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-Europe-from-original.xdelta.part3', bytes: 17597992 }
    ],
    patchBytes: 167597992,
    patchSha256: '8971eeed9077475cfc277100a1d3f4e9c8622592cb9f4264bddac066df2531e8',
    outputName: 'GT-PSP-Career-1.3-beta19.1-Europe.iso',
    outputBytes: 1358168064,
    outputCrc32: 'C4A0DBF0'
  }),
  Object.freeze({
    region: 'Europe',
    version: '1.3 beta 19.1',
    from: 'release',
    label: 'beta 17 ',
    inputBytes: 1348337664,
    inputs: { '764C0ECF': 'Career 1.3 beta 17 ISO (Europe)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-Europe-from-beta17.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19.1-Europe-from-beta17.xdelta.part2', bytes: 66366782 }
    ],
    patchBytes: 141366782,
    patchSha256: '9ac3eb3c98469c0da7605646d0285e3c822a4243e5015bff28ab8c75e3ed4f9a',
    outputName: 'GT-PSP-Career-1.3-beta19.1-Europe.iso',
    outputBytes: 1358168064,
    outputCrc32: 'C4A0DBF0'
  })
]);

// Earlier career ISOs the page recognises: the beta is made from beta 17, from 1.2 or from the original disc.
const CAREER_OLD_RELEASES = Object.freeze([
  Object.freeze({ region: 'USA', version: '1.0.0', bytes: 1132199936, crc32: '5FCB3D96' }),
  Object.freeze({ region: 'USA', version: '1.1', bytes: 1137475584, crc32: 'A034807E' }),
  Object.freeze({ region: 'USA', version: '1.1.1', bytes: 1137475584, crc32: '709DCC77' }),
  Object.freeze({ region: 'Europe', version: '1.1.1', bytes: 1222475776, crc32: 'DE8DDC32' }),
  Object.freeze({ region: 'USA', version: '1.3 beta 16', bytes: 1246822400, crc32: 'F6417281' }),
  Object.freeze({ region: 'Europe', version: '1.3 beta 16', bytes: 1341259776, crc32: 'BA9F8C53' })
]);

// The discs the patches are made for: iso-info.js reads the ID from the selected file.
const CAREER_DISCS = Object.freeze({ UCUS98632: 'USA', UCES01245: 'Europe' });
