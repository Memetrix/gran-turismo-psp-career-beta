// One entry per patch of the beta: from Career 1.2 ('release') and from the unmodified disc ('original'). The worker counts the
// CRC32 of the chosen file and lets it decide. A patch is cut into parts under GitHub's 100 MB limit; patchBytes and
// patchSha256 are those of the whole file on the release page. The page sends no file from the release: it has no CORS.
const CAREER_PATCHES = Object.freeze([
  Object.freeze({
    region: 'USA',
    version: '1.3 beta 17',
    from: 'release',
    inputBytes: 1152876544,
    inputs: { '5C3DC3FA': 'Career 1.2 ISO (USA)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta17-USA-from-1.2.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta17-USA-from-1.2.xdelta.part2', bytes: 72004798 }
    ],
    patchBytes: 147004798,
    patchSha256: 'b3eda73645627c837e37c92409accf83d3d46be4c19ad5ab64b253f44b3abb9b',
    outputName: 'GT-PSP-Career-1.3-beta17-USA.iso',
    outputBytes: 1260650496,
    outputCrc32: '83B89579'
  }),
  Object.freeze({
    region: 'USA',
    version: '1.3 beta 17',
    from: 'original',
    inputBytes: 1097826304,
    inputs: { '9613AC93': 'USA UMD v1.00', '1EADB6B4': 'USA UMD v2.00', '71DCC467': 'USA v2.00' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta17-USA-from-original.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta17-USA-from-original.xdelta.part2', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta17-USA-from-original.xdelta.part3', bytes: 10853275 }
    ],
    patchBytes: 160853275,
    patchSha256: 'a5014fbddf066f50ff2e2b80aed54cdcd2bad539902d2a83f53f914980a78426',
    outputName: 'GT-PSP-Career-1.3-beta17-USA.iso',
    outputBytes: 1260650496,
    outputCrc32: '83B89579'
  }),
  Object.freeze({
    region: 'Europe',
    version: '1.3 beta 17',
    from: 'release',
    inputBytes: 1237614592,
    inputs: { '8B6C0FA2': 'Career 1.2 ISO (Europe)' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta17-Europe-from-1.2.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta17-Europe-from-1.2.xdelta.part2', bytes: 73238601 }
    ],
    patchBytes: 148238601,
    patchSha256: '2dc99208cc8dbabec497a7f567e66cedf873d884eb47471fef241eee9f13bf9c',
    outputName: 'GT-PSP-Career-1.3-beta17-Europe.iso',
    outputBytes: 1348337664,
    outputCrc32: '764C0ECF'
  }),
  Object.freeze({
    region: 'Europe',
    version: '1.3 beta 17',
    from: 'original',
    inputBytes: 1177026560,
    inputs: { 'DA79C7C1': 'Europe UMD v2.00' },
    patchParts: [
      { path: 'patches/GT-PSP-Career-1.3-beta17-Europe-from-original.xdelta.part1', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta17-Europe-from-original.xdelta.part2', bytes: 75000000 },
      { path: 'patches/GT-PSP-Career-1.3-beta17-Europe-from-original.xdelta.part3', bytes: 6626550 }
    ],
    patchBytes: 156626550,
    patchSha256: 'e4cc117e3973ac679950dc6d7a5406447fc1feeeedc569a3d51b7c9f7958ba53',
    outputName: 'GT-PSP-Career-1.3-beta17-Europe.iso',
    outputBytes: 1348337664,
    outputCrc32: '764C0ECF'
  })
]);

// Earlier career ISOs the page recognises: the beta is made from 1.2 or from the original disc.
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
