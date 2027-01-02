// One entry per patch of the beta: from Career 1.2 and beta 17 ('release') and from the unmodified disc ('original'). The worker counts the
// CRC32 of the chosen file and lets it decide. A patch is cut into parts under GitHub's 100 MB limit; patchBytes and
// patchSha256 are those of the whole file on the release page. The page sends no file from the release: it has no CORS.
const CAREER_PATCHES = Object.freeze([
  Object.freeze({
    region: 'USA',
    version: '1.3 beta 19',
    from: 'release',
    inputBytes: 1152876544,
    inputs: { '5C3DC3FA': 'Career 1.2 ISO (USA)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19-USA-from-1.2.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19-USA-from-1.2.xdelta.part2', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19-USA-from-1.2.xdelta.part3', bytes: 6743537 }
    ],
    patchBytes: 156743537,
    patchSha256: '12d981eb7a8dcf9093cdbcf76bad5f347281459afa5443fbe622cbd3c52e8728',
    outputName: 'GT-PSP-Career-1.3-beta19-USA.iso',
    outputBytes: 1270480896,
    outputCrc32: '1D5AFC85'
  }),
  Object.freeze({
    region: 'USA',
    version: '1.3 beta 19',
    from: 'original',
    inputBytes: 1097826304,
    inputs: { '9613AC93': 'USA UMD v1.00', '1EADB6B4': 'USA UMD v2.00', '71DCC467': 'USA v2.00' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19-USA-from-original.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19-USA-from-original.xdelta.part2', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19-USA-from-original.xdelta.part3', bytes: 21242979 }
    ],
    patchBytes: 171242979,
    patchSha256: 'a6c3d1dea4622790b5b32cb7f19b9fc36afb811bd2ba3c8285142927bf28a7da',
    outputName: 'GT-PSP-Career-1.3-beta19-USA.iso',
    outputBytes: 1270480896,
    outputCrc32: '1D5AFC85'
  }),
  Object.freeze({
    region: 'USA',
    version: '1.3 beta 19',
    from: 'release',
    label: 'beta 17 ',
    inputBytes: 1260650496,
    inputs: { '83B89579': 'Career 1.3 beta 17 ISO (USA)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19-USA-from-beta17.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19-USA-from-beta17.xdelta.part2', bytes: 61821819 }
    ],
    patchBytes: 136821819,
    patchSha256: '865f1e700da6b1d5c7d3df5d55ffba730e36f3413b9d9db3632dbacec88c3d95',
    outputName: 'GT-PSP-Career-1.3-beta19-USA.iso',
    outputBytes: 1270480896,
    outputCrc32: '1D5AFC85'
  }),
  Object.freeze({
    region: 'Europe',
    version: '1.3 beta 19',
    from: 'release',
    inputBytes: 1237614592,
    inputs: { '8B6C0FA2': 'Career 1.2 ISO (Europe)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19-Europe-from-1.2.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19-Europe-from-1.2.xdelta.part2', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19-Europe-from-1.2.xdelta.part3', bytes: 8558444 }
    ],
    patchBytes: 158558444,
    patchSha256: '1686b366ccba163a4cbc137dd025d20d5a7e65c4f0d4bada81e522f2f422e7f5',
    outputName: 'GT-PSP-Career-1.3-beta19-Europe.iso',
    outputBytes: 1358168064,
    outputCrc32: '2CAF3B1B'
  }),
  Object.freeze({
    region: 'Europe',
    version: '1.3 beta 19',
    from: 'original',
    inputBytes: 1177026560,
    inputs: { 'DA79C7C1': 'Europe UMD v2.00' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19-Europe-from-original.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19-Europe-from-original.xdelta.part2', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19-Europe-from-original.xdelta.part3', bytes: 17603551 }
    ],
    patchBytes: 167603551,
    patchSha256: 'bd0ff3e434bdb3facdbe26b8203272582e7f7cdd2340a46a0959bcc0f76b8062',
    outputName: 'GT-PSP-Career-1.3-beta19-Europe.iso',
    outputBytes: 1358168064,
    outputCrc32: '2CAF3B1B'
  }),
  Object.freeze({
    region: 'Europe',
    version: '1.3 beta 19',
    from: 'release',
    label: 'beta 17 ',
    inputBytes: 1348337664,
    inputs: { '764C0ECF': 'Career 1.3 beta 17 ISO (Europe)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta19-Europe-from-beta17.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta19-Europe-from-beta17.xdelta.part2', bytes: 66389390 }
    ],
    patchBytes: 141389390,
    patchSha256: '09a715acb00d63c1ee938d5f0fef486065338b49edfef02fd19a220d7a91fcd5',
    outputName: 'GT-PSP-Career-1.3-beta19-Europe.iso',
    outputBytes: 1358168064,
    outputCrc32: '2CAF3B1B'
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
