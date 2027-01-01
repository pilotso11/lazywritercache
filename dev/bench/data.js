window.BENCHMARK_DATA = {
  "lastUpdate": 1798820760279,
  "repoUrl": "https://github.com/pilotso11/lazywritercache",
  "entries": {
    "Go Benchmark": [
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "582c1b031970a2937647b2bafb8ae9e1b17c0b3c",
          "message": "Update go.yml to add benchmarks",
          "timestamp": "2025-06-04T22:31:40Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/10/commits/582c1b031970a2937647b2bafb8ae9e1b17c0b3c"
        },
        "date": 1749376495643,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 287.2,
            "unit": "ns/op\t     150 B/op\t       3 allocs/op",
            "extra": "4364035 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 287.2,
            "unit": "ns/op",
            "extra": "4364035 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 150,
            "unit": "B/op",
            "extra": "4364035 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4364035 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 284.7,
            "unit": "ns/op\t     141 B/op\t       3 allocs/op",
            "extra": "4028944 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 284.7,
            "unit": "ns/op",
            "extra": "4028944 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 141,
            "unit": "B/op",
            "extra": "4028944 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4028944 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 82.09,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "12982452 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 82.09,
            "unit": "ns/op",
            "extra": "12982452 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "12982452 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "12982452 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 109.3,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10998994 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 109.3,
            "unit": "ns/op",
            "extra": "10998994 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10998994 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10998994 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 703,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1696614 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 703,
            "unit": "ns/op",
            "extra": "1696614 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1696614 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1696614 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1659,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "709537 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1659,
            "unit": "ns/op",
            "extra": "709537 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "709537 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "709537 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "d745531862e3fe7a62bb9fb3f533e5c2d96a7588",
          "message": "Update go.yml to add benchmarks",
          "timestamp": "2025-06-04T22:31:40Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/10/commits/d745531862e3fe7a62bb9fb3f533e5c2d96a7588"
        },
        "date": 1749376762401,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 272.1,
            "unit": "ns/op\t     149 B/op\t       3 allocs/op",
            "extra": "4392747 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 272.1,
            "unit": "ns/op",
            "extra": "4392747 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 149,
            "unit": "B/op",
            "extra": "4392747 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4392747 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 280,
            "unit": "ns/op\t     142 B/op\t       3 allocs/op",
            "extra": "3959464 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 280,
            "unit": "ns/op",
            "extra": "3959464 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 142,
            "unit": "B/op",
            "extra": "3959464 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3959464 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 81.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13112714 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 81.5,
            "unit": "ns/op",
            "extra": "13112714 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13112714 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13112714 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 108.6,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10396686 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 108.6,
            "unit": "ns/op",
            "extra": "10396686 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10396686 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10396686 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 691,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1708071 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 691,
            "unit": "ns/op",
            "extra": "1708071 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1708071 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1708071 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1661,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "728703 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1661,
            "unit": "ns/op",
            "extra": "728703 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "728703 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "728703 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "157557646f0a0fb88bdd2a7e560737846ee1a1d4",
          "message": "Update go.yml to add benchmarks",
          "timestamp": "2025-06-04T22:31:40Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/10/commits/157557646f0a0fb88bdd2a7e560737846ee1a1d4"
        },
        "date": 1749376815176,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 266.2,
            "unit": "ns/op\t     135 B/op\t       3 allocs/op",
            "extra": "4126905 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 266.2,
            "unit": "ns/op",
            "extra": "4126905 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 135,
            "unit": "B/op",
            "extra": "4126905 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4126905 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 308.8,
            "unit": "ns/op\t     141 B/op\t       3 allocs/op",
            "extra": "3267861 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 308.8,
            "unit": "ns/op",
            "extra": "3267861 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 141,
            "unit": "B/op",
            "extra": "3267861 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3267861 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 82.02,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13156359 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 82.02,
            "unit": "ns/op",
            "extra": "13156359 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13156359 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13156359 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 108.1,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "9565578 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 108.1,
            "unit": "ns/op",
            "extra": "9565578 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "9565578 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9565578 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 706,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1707498 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 706,
            "unit": "ns/op",
            "extra": "1707498 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1707498 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1707498 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1702,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "718510 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1702,
            "unit": "ns/op",
            "extra": "718510 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "718510 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "718510 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "12233f0dbcc4969f5c79f532d89b8ee4b24a251c",
          "message": "Update go.yml to add benchmarks",
          "timestamp": "2025-06-04T22:31:40Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/10/commits/12233f0dbcc4969f5c79f532d89b8ee4b24a251c"
        },
        "date": 1749376873755,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 272.3,
            "unit": "ns/op\t     149 B/op\t       3 allocs/op",
            "extra": "4411953 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 272.3,
            "unit": "ns/op",
            "extra": "4411953 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 149,
            "unit": "B/op",
            "extra": "4411953 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4411953 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 275.6,
            "unit": "ns/op\t     140 B/op\t       3 allocs/op",
            "extra": "4054426 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 275.6,
            "unit": "ns/op",
            "extra": "4054426 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 140,
            "unit": "B/op",
            "extra": "4054426 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4054426 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 81.13,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13083759 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 81.13,
            "unit": "ns/op",
            "extra": "13083759 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13083759 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13083759 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 108.3,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10381230 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 108.3,
            "unit": "ns/op",
            "extra": "10381230 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10381230 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10381230 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 699.3,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1696209 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 699.3,
            "unit": "ns/op",
            "extra": "1696209 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1696209 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1696209 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1681,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "708169 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1681,
            "unit": "ns/op",
            "extra": "708169 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "708169 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "708169 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "seth@oshers.com",
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "56c16a8abb2e758dae762c84b04f99bab8115992",
          "message": "Merge pull request #10 from pilotso11/pilotso11-patch-1\n\nUpdate go.yml to add benchmarks",
          "timestamp": "2025-06-08T11:02:01+01:00",
          "tree_id": "254bc8a9fb35223ffbb600b82139cb477584bb8a",
          "url": "https://github.com/pilotso11/lazywritercache/commit/56c16a8abb2e758dae762c84b04f99bab8115992"
        },
        "date": 1749376964500,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 279.1,
            "unit": "ns/op\t     149 B/op\t       3 allocs/op",
            "extra": "4426376 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 279.1,
            "unit": "ns/op",
            "extra": "4426376 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 149,
            "unit": "B/op",
            "extra": "4426376 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4426376 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 281.6,
            "unit": "ns/op\t     141 B/op\t       3 allocs/op",
            "extra": "4048660 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 281.6,
            "unit": "ns/op",
            "extra": "4048660 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 141,
            "unit": "B/op",
            "extra": "4048660 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4048660 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 81,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13140746 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 81,
            "unit": "ns/op",
            "extra": "13140746 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13140746 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13140746 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 108,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "10115096 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 108,
            "unit": "ns/op",
            "extra": "10115096 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "10115096 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10115096 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 698.6,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1695924 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 698.6,
            "unit": "ns/op",
            "extra": "1695924 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1695924 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1695924 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1659,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "717262 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1659,
            "unit": "ns/op",
            "extra": "717262 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "717262 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "717262 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "1b97835d21f45e92e7650ff294ed879303674361",
          "message": "Improve locking",
          "timestamp": "2025-06-08T10:02:05Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/9/commits/1b97835d21f45e92e7650ff294ed879303674361"
        },
        "date": 1749377434111,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 327.1,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3574633 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 327.1,
            "unit": "ns/op",
            "extra": "3574633 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3574633 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3574633 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 394.7,
            "unit": "ns/op\t     115 B/op\t       7 allocs/op",
            "extra": "2958865 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 394.7,
            "unit": "ns/op",
            "extra": "2958865 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 115,
            "unit": "B/op",
            "extra": "2958865 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2958865 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 78.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "16075204 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 78.6,
            "unit": "ns/op",
            "extra": "16075204 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "16075204 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "16075204 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 126.9,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "9074018 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 126.9,
            "unit": "ns/op",
            "extra": "9074018 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "9074018 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9074018 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 160.3,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "6462334 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 160.3,
            "unit": "ns/op",
            "extra": "6462334 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "6462334 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "6462334 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 321.9,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3332476 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 321.9,
            "unit": "ns/op",
            "extra": "3332476 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3332476 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3332476 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 639.7,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1808064 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 639.7,
            "unit": "ns/op",
            "extra": "1808064 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1808064 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1808064 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 280.6,
            "unit": "ns/op\t     149 B/op\t       3 allocs/op",
            "extra": "4416446 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 280.6,
            "unit": "ns/op",
            "extra": "4416446 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 149,
            "unit": "B/op",
            "extra": "4416446 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4416446 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 289.3,
            "unit": "ns/op\t     142 B/op\t       3 allocs/op",
            "extra": "3959712 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 289.3,
            "unit": "ns/op",
            "extra": "3959712 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 142,
            "unit": "B/op",
            "extra": "3959712 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3959712 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 80.41,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13348135 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 80.41,
            "unit": "ns/op",
            "extra": "13348135 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13348135 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13348135 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 113.8,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "10043428 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 113.8,
            "unit": "ns/op",
            "extra": "10043428 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "10043428 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10043428 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 687.7,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1717802 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 687.7,
            "unit": "ns/op",
            "extra": "1717802 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1717802 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1717802 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1634,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "727177 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1634,
            "unit": "ns/op",
            "extra": "727177 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "727177 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "727177 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3984,
            "unit": "ns/op\t      34 B/op\t       0 allocs/op",
            "extra": "251257 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3984,
            "unit": "ns/op",
            "extra": "251257 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 34,
            "unit": "B/op",
            "extra": "251257 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "251257 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "seth@oshers.com",
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "06e257ff380d35b759ee5b53669e67728a13b459",
          "message": "Merge pull request #9 from pilotso11/improve-locking\n\nImprove locking",
          "timestamp": "2025-06-08T11:13:38+01:00",
          "tree_id": "192ad5212e67923a834c70ce91c4a37d6416be0a",
          "url": "https://github.com/pilotso11/lazywritercache/commit/06e257ff380d35b759ee5b53669e67728a13b459"
        },
        "date": 1749377680771,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 327,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3538893 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 327,
            "unit": "ns/op",
            "extra": "3538893 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3538893 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3538893 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 395.7,
            "unit": "ns/op\t     115 B/op\t       7 allocs/op",
            "extra": "2976208 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 395.7,
            "unit": "ns/op",
            "extra": "2976208 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 115,
            "unit": "B/op",
            "extra": "2976208 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2976208 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 73.98,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "16825731 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 73.98,
            "unit": "ns/op",
            "extra": "16825731 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "16825731 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "16825731 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 101.4,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10580175 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 101.4,
            "unit": "ns/op",
            "extra": "10580175 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10580175 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10580175 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 161.7,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "7302452 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 161.7,
            "unit": "ns/op",
            "extra": "7302452 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "7302452 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7302452 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 313.6,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3361472 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 313.6,
            "unit": "ns/op",
            "extra": "3361472 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3361472 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3361472 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 627.7,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1835407 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 627.7,
            "unit": "ns/op",
            "extra": "1835407 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1835407 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1835407 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 267,
            "unit": "ns/op\t     151 B/op\t       3 allocs/op",
            "extra": "4338571 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 267,
            "unit": "ns/op",
            "extra": "4338571 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 151,
            "unit": "B/op",
            "extra": "4338571 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4338571 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 305.3,
            "unit": "ns/op\t     146 B/op\t       3 allocs/op",
            "extra": "3830572 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 305.3,
            "unit": "ns/op",
            "extra": "3830572 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 146,
            "unit": "B/op",
            "extra": "3830572 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3830572 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 80.09,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13453686 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 80.09,
            "unit": "ns/op",
            "extra": "13453686 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13453686 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13453686 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 109.1,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "10097592 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 109.1,
            "unit": "ns/op",
            "extra": "10097592 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "10097592 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10097592 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 690.1,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1707085 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 690.1,
            "unit": "ns/op",
            "extra": "1707085 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1707085 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1707085 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1651,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "733848 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1651,
            "unit": "ns/op",
            "extra": "733848 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "733848 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "733848 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3894,
            "unit": "ns/op\t      27 B/op\t       0 allocs/op",
            "extra": "307033 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3894,
            "unit": "ns/op",
            "extra": "307033 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 27,
            "unit": "B/op",
            "extra": "307033 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "307033 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "7324c7ad25e90223e730ffe1864744a14c9cc8fe",
          "message": "codebase-improvements",
          "timestamp": "2025-06-08T10:13:44Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/11/commits/7324c7ad25e90223e730ffe1864744a14c9cc8fe"
        },
        "date": 1749398597706,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 347,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3408241 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 347,
            "unit": "ns/op",
            "extra": "3408241 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3408241 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3408241 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 402.8,
            "unit": "ns/op\t     116 B/op\t       7 allocs/op",
            "extra": "2591595 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 402.8,
            "unit": "ns/op",
            "extra": "2591595 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 116,
            "unit": "B/op",
            "extra": "2591595 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2591595 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 73.61,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "16103270 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 73.61,
            "unit": "ns/op",
            "extra": "16103270 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "16103270 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "16103270 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 127,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "8540643 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 127,
            "unit": "ns/op",
            "extra": "8540643 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "8540643 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "8540643 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 158.2,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "7587050 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 158.2,
            "unit": "ns/op",
            "extra": "7587050 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "7587050 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7587050 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 319.5,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3397314 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 319.5,
            "unit": "ns/op",
            "extra": "3397314 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3397314 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3397314 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 631,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1691977 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 631,
            "unit": "ns/op",
            "extra": "1691977 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1691977 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1691977 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 269.1,
            "unit": "ns/op\t     150 B/op\t       3 allocs/op",
            "extra": "4350591 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 269.1,
            "unit": "ns/op",
            "extra": "4350591 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 150,
            "unit": "B/op",
            "extra": "4350591 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4350591 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 287,
            "unit": "ns/op\t     144 B/op\t       3 allocs/op",
            "extra": "3875474 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 287,
            "unit": "ns/op",
            "extra": "3875474 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 144,
            "unit": "B/op",
            "extra": "3875474 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3875474 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 79.69,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13448524 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 79.69,
            "unit": "ns/op",
            "extra": "13448524 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13448524 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13448524 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 106.9,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10265738 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 106.9,
            "unit": "ns/op",
            "extra": "10265738 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10265738 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10265738 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 689.5,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1731213 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 689.5,
            "unit": "ns/op",
            "extra": "1731213 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1731213 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1731213 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1656,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "729040 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1656,
            "unit": "ns/op",
            "extra": "729040 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "729040 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "729040 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3905,
            "unit": "ns/op\t      27 B/op\t       0 allocs/op",
            "extra": "309464 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3905,
            "unit": "ns/op",
            "extra": "309464 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 27,
            "unit": "B/op",
            "extra": "309464 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "309464 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "seth@oshers.com",
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "64a5cb0a08147752e0fd308d2748dfb37914aedf",
          "message": "Merge pull request #11 from pilotso11/codebase-improvements\n\ncodebase-improvements",
          "timestamp": "2025-06-08T18:03:18+01:00",
          "tree_id": "4ee258c744cbaaf653c0ba215822e7d687a4a186",
          "url": "https://github.com/pilotso11/lazywritercache/commit/64a5cb0a08147752e0fd308d2748dfb37914aedf"
        },
        "date": 1749407190418,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 332.7,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3517850 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 332.7,
            "unit": "ns/op",
            "extra": "3517850 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3517850 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3517850 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 448.6,
            "unit": "ns/op\t     116 B/op\t       7 allocs/op",
            "extra": "2687662 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 448.6,
            "unit": "ns/op",
            "extra": "2687662 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 116,
            "unit": "B/op",
            "extra": "2687662 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2687662 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 74.71,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "16032998 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 74.71,
            "unit": "ns/op",
            "extra": "16032998 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "16032998 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "16032998 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 111.8,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "9325062 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 111.8,
            "unit": "ns/op",
            "extra": "9325062 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "9325062 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9325062 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 168.5,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "7453934 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 168.5,
            "unit": "ns/op",
            "extra": "7453934 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "7453934 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7453934 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 324.7,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3542697 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 324.7,
            "unit": "ns/op",
            "extra": "3542697 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3542697 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3542697 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 644.3,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1628448 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 644.3,
            "unit": "ns/op",
            "extra": "1628448 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1628448 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1628448 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 263.3,
            "unit": "ns/op\t     134 B/op\t       3 allocs/op",
            "extra": "4175152 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 263.3,
            "unit": "ns/op",
            "extra": "4175152 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 134,
            "unit": "B/op",
            "extra": "4175152 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4175152 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 300,
            "unit": "ns/op\t     139 B/op\t       3 allocs/op",
            "extra": "3337129 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 300,
            "unit": "ns/op",
            "extra": "3337129 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 139,
            "unit": "B/op",
            "extra": "3337129 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3337129 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 82.09,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13282306 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 82.09,
            "unit": "ns/op",
            "extra": "13282306 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13282306 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13282306 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 110.4,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "9594523 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 110.4,
            "unit": "ns/op",
            "extra": "9594523 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "9594523 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9594523 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 691.9,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1709672 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 691.9,
            "unit": "ns/op",
            "extra": "1709672 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1709672 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1709672 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1651,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "712842 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1651,
            "unit": "ns/op",
            "extra": "712842 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "712842 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "712842 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 4000,
            "unit": "ns/op\t      28 B/op\t       0 allocs/op",
            "extra": "299532 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 4000,
            "unit": "ns/op",
            "extra": "299532 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 28,
            "unit": "B/op",
            "extra": "299532 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "299532 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "7301460f6668b35c1198f091b8ad8fdf3070937f",
          "message": "update dependencies",
          "timestamp": "2025-06-08T17:03:23Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/13/commits/7301460f6668b35c1198f091b8ad8fdf3070937f"
        },
        "date": 1749408516732,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 332.5,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3503598 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 332.5,
            "unit": "ns/op",
            "extra": "3503598 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3503598 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3503598 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 384.9,
            "unit": "ns/op\t     115 B/op\t       7 allocs/op",
            "extra": "2840847 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 384.9,
            "unit": "ns/op",
            "extra": "2840847 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 115,
            "unit": "B/op",
            "extra": "2840847 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2840847 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 73.02,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "16350111 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 73.02,
            "unit": "ns/op",
            "extra": "16350111 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "16350111 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "16350111 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 99.74,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "11539939 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 99.74,
            "unit": "ns/op",
            "extra": "11539939 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "11539939 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11539939 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 158.7,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "7501774 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 158.7,
            "unit": "ns/op",
            "extra": "7501774 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "7501774 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7501774 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 318.4,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3324812 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 318.4,
            "unit": "ns/op",
            "extra": "3324812 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3324812 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3324812 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 625.9,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1771434 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 625.9,
            "unit": "ns/op",
            "extra": "1771434 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1771434 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1771434 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 262.6,
            "unit": "ns/op\t     148 B/op\t       3 allocs/op",
            "extra": "4459251 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 262.6,
            "unit": "ns/op",
            "extra": "4459251 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 148,
            "unit": "B/op",
            "extra": "4459251 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4459251 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 284.2,
            "unit": "ns/op\t     141 B/op\t       3 allocs/op",
            "extra": "4010338 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 284.2,
            "unit": "ns/op",
            "extra": "4010338 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 141,
            "unit": "B/op",
            "extra": "4010338 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4010338 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 78.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13825160 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 78.6,
            "unit": "ns/op",
            "extra": "13825160 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13825160 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13825160 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 105,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10400479 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 105,
            "unit": "ns/op",
            "extra": "10400479 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10400479 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10400479 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 680.1,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1693603 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 680.1,
            "unit": "ns/op",
            "extra": "1693603 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1693603 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1693603 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1638,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "744057 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1638,
            "unit": "ns/op",
            "extra": "744057 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "744057 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "744057 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3902,
            "unit": "ns/op\t      27 B/op\t       0 allocs/op",
            "extra": "314314 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3902,
            "unit": "ns/op",
            "extra": "314314 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 27,
            "unit": "B/op",
            "extra": "314314 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "314314 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "d322ea604390ff1f97eb789c334360b53a83d3fb",
          "message": "Update codeql.yml",
          "timestamp": "2025-06-08T17:03:23Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/14/commits/d322ea604390ff1f97eb789c334360b53a83d3fb"
        },
        "date": 1749408580878,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 325,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3513009 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 325,
            "unit": "ns/op",
            "extra": "3513009 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3513009 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3513009 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 394.8,
            "unit": "ns/op\t     115 B/op\t       7 allocs/op",
            "extra": "2865956 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 394.8,
            "unit": "ns/op",
            "extra": "2865956 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 115,
            "unit": "B/op",
            "extra": "2865956 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2865956 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 73.42,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "16206068 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 73.42,
            "unit": "ns/op",
            "extra": "16206068 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "16206068 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "16206068 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 101.2,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10789400 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 101.2,
            "unit": "ns/op",
            "extra": "10789400 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10789400 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10789400 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 161.4,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "7200796 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 161.4,
            "unit": "ns/op",
            "extra": "7200796 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "7200796 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7200796 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 321.4,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3198379 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 321.4,
            "unit": "ns/op",
            "extra": "3198379 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3198379 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3198379 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 642.3,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1792278 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 642.3,
            "unit": "ns/op",
            "extra": "1792278 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1792278 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1792278 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 294.5,
            "unit": "ns/op\t     148 B/op\t       3 allocs/op",
            "extra": "4458099 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 294.5,
            "unit": "ns/op",
            "extra": "4458099 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 148,
            "unit": "B/op",
            "extra": "4458099 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4458099 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 292.9,
            "unit": "ns/op\t     145 B/op\t       3 allocs/op",
            "extra": "3858162 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 292.9,
            "unit": "ns/op",
            "extra": "3858162 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 145,
            "unit": "B/op",
            "extra": "3858162 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3858162 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 81.23,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13223712 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 81.23,
            "unit": "ns/op",
            "extra": "13223712 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13223712 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13223712 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 118.1,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "9319947 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 118.1,
            "unit": "ns/op",
            "extra": "9319947 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "9319947 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9319947 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 701,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1718674 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 701,
            "unit": "ns/op",
            "extra": "1718674 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1718674 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1718674 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1659,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "737317 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1659,
            "unit": "ns/op",
            "extra": "737317 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "737317 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "737317 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3872,
            "unit": "ns/op\t      27 B/op\t       0 allocs/op",
            "extra": "306253 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3872,
            "unit": "ns/op",
            "extra": "306253 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 27,
            "unit": "B/op",
            "extra": "306253 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "306253 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "051478ac225c8b11a4644b57f7bd85ef19fb1122",
          "message": "update dependencies",
          "timestamp": "2025-06-08T17:03:23Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/13/commits/051478ac225c8b11a4644b57f7bd85ef19fb1122"
        },
        "date": 1749408644954,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 324.3,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3558910 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 324.3,
            "unit": "ns/op",
            "extra": "3558910 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3558910 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3558910 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 383.2,
            "unit": "ns/op\t     115 B/op\t       7 allocs/op",
            "extra": "2985297 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 383.2,
            "unit": "ns/op",
            "extra": "2985297 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 115,
            "unit": "B/op",
            "extra": "2985297 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2985297 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 70.44,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "16777653 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 70.44,
            "unit": "ns/op",
            "extra": "16777653 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "16777653 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "16777653 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 97.77,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "12044221 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 97.77,
            "unit": "ns/op",
            "extra": "12044221 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "12044221 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "12044221 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 162.1,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "7486548 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 162.1,
            "unit": "ns/op",
            "extra": "7486548 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "7486548 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7486548 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 327.4,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3597752 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 327.4,
            "unit": "ns/op",
            "extra": "3597752 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3597752 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3597752 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 639.2,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1769599 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 639.2,
            "unit": "ns/op",
            "extra": "1769599 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1769599 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1769599 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 285.7,
            "unit": "ns/op\t     152 B/op\t       3 allocs/op",
            "extra": "4270485 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 285.7,
            "unit": "ns/op",
            "extra": "4270485 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 152,
            "unit": "B/op",
            "extra": "4270485 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4270485 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 305.9,
            "unit": "ns/op\t     141 B/op\t       3 allocs/op",
            "extra": "4004691 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 305.9,
            "unit": "ns/op",
            "extra": "4004691 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 141,
            "unit": "B/op",
            "extra": "4004691 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4004691 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 81.89,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "12780043 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 81.89,
            "unit": "ns/op",
            "extra": "12780043 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "12780043 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "12780043 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 108.7,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "9876313 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 108.7,
            "unit": "ns/op",
            "extra": "9876313 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "9876313 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9876313 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 698,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1685516 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 698,
            "unit": "ns/op",
            "extra": "1685516 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1685516 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1685516 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1649,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "712162 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1649,
            "unit": "ns/op",
            "extra": "712162 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "712162 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "712162 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 4011,
            "unit": "ns/op\t      28 B/op\t       0 allocs/op",
            "extra": "296635 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 4011,
            "unit": "ns/op",
            "extra": "296635 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 28,
            "unit": "B/op",
            "extra": "296635 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "296635 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "10f71ec594cc4b70eebd81016ef6328d59e42805",
          "message": "update dependencies",
          "timestamp": "2025-06-08T18:56:29Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/13/commits/10f71ec594cc4b70eebd81016ef6328d59e42805"
        },
        "date": 1749409061521,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 330.2,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3588661 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 330.2,
            "unit": "ns/op",
            "extra": "3588661 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3588661 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3588661 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 425.6,
            "unit": "ns/op\t     116 B/op\t       7 allocs/op",
            "extra": "2690584 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 425.6,
            "unit": "ns/op",
            "extra": "2690584 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 116,
            "unit": "B/op",
            "extra": "2690584 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2690584 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 74.26,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "16624471 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 74.26,
            "unit": "ns/op",
            "extra": "16624471 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "16624471 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "16624471 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 113.1,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "9755878 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 113.1,
            "unit": "ns/op",
            "extra": "9755878 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "9755878 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9755878 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 161.1,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "7445664 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 161.1,
            "unit": "ns/op",
            "extra": "7445664 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "7445664 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7445664 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 324.1,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3281679 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 324.1,
            "unit": "ns/op",
            "extra": "3281679 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3281679 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3281679 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 710.3,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1753965 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 710.3,
            "unit": "ns/op",
            "extra": "1753965 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1753965 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1753965 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 264.7,
            "unit": "ns/op\t     137 B/op\t       3 allocs/op",
            "extra": "4058170 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 264.7,
            "unit": "ns/op",
            "extra": "4058170 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 137,
            "unit": "B/op",
            "extra": "4058170 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4058170 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 305.3,
            "unit": "ns/op\t     148 B/op\t       3 allocs/op",
            "extra": "3718442 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 305.3,
            "unit": "ns/op",
            "extra": "3718442 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 148,
            "unit": "B/op",
            "extra": "3718442 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3718442 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 80.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13675166 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 80.4,
            "unit": "ns/op",
            "extra": "13675166 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13675166 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13675166 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 117.9,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "8994406 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 117.9,
            "unit": "ns/op",
            "extra": "8994406 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "8994406 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "8994406 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 698.6,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1706940 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 698.6,
            "unit": "ns/op",
            "extra": "1706940 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1706940 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1706940 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1679,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "718298 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1679,
            "unit": "ns/op",
            "extra": "718298 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "718298 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "718298 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 4028,
            "unit": "ns/op\t      28 B/op\t       0 allocs/op",
            "extra": "299443 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 4028,
            "unit": "ns/op",
            "extra": "299443 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 28,
            "unit": "B/op",
            "extra": "299443 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "299443 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "seth@oshers.com",
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "23402d36eb278bde7b853f38b633052340e8059a",
          "message": "Merge pull request #13 from pilotso11/dependency-updates\n\nupdate dependencies",
          "timestamp": "2025-06-08T19:58:38+01:00",
          "tree_id": "584b1593adf8efc1226350f12be61442f2bd0766",
          "url": "https://github.com/pilotso11/lazywritercache/commit/23402d36eb278bde7b853f38b633052340e8059a"
        },
        "date": 1749409208068,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 334.5,
            "unit": "ns/op\t     110 B/op\t       6 allocs/op",
            "extra": "3395438 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 334.5,
            "unit": "ns/op",
            "extra": "3395438 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 110,
            "unit": "B/op",
            "extra": "3395438 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3395438 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 425.5,
            "unit": "ns/op\t     116 B/op\t       7 allocs/op",
            "extra": "2780830 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 425.5,
            "unit": "ns/op",
            "extra": "2780830 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 116,
            "unit": "B/op",
            "extra": "2780830 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2780830 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 74.59,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "15957277 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 74.59,
            "unit": "ns/op",
            "extra": "15957277 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "15957277 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "15957277 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 111,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10203127 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 111,
            "unit": "ns/op",
            "extra": "10203127 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10203127 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10203127 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 161.1,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "7356949 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 161.1,
            "unit": "ns/op",
            "extra": "7356949 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "7356949 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7356949 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 322.6,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3709172 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 322.6,
            "unit": "ns/op",
            "extra": "3709172 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3709172 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3709172 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 647.8,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1765758 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 647.8,
            "unit": "ns/op",
            "extra": "1765758 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1765758 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1765758 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 278.2,
            "unit": "ns/op\t     152 B/op\t       3 allocs/op",
            "extra": "4262684 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 278.2,
            "unit": "ns/op",
            "extra": "4262684 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 152,
            "unit": "B/op",
            "extra": "4262684 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4262684 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 302.7,
            "unit": "ns/op\t     152 B/op\t       3 allocs/op",
            "extra": "3563197 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 302.7,
            "unit": "ns/op",
            "extra": "3563197 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 152,
            "unit": "B/op",
            "extra": "3563197 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3563197 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 81.86,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13145012 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 81.86,
            "unit": "ns/op",
            "extra": "13145012 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13145012 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13145012 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 121.7,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "8504739 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 121.7,
            "unit": "ns/op",
            "extra": "8504739 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "8504739 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "8504739 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 687.1,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1705735 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 687.1,
            "unit": "ns/op",
            "extra": "1705735 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1705735 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1705735 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1660,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "716496 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1660,
            "unit": "ns/op",
            "extra": "716496 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "716496 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "716496 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3949,
            "unit": "ns/op\t      28 B/op\t       0 allocs/op",
            "extra": "301112 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3949,
            "unit": "ns/op",
            "extra": "301112 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 28,
            "unit": "B/op",
            "extra": "301112 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "301112 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "a607713865dae7b203d225803e2642fe185024ad",
          "message": "make-lock-free-key-generic",
          "timestamp": "2025-06-08T18:58:43Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/16/commits/a607713865dae7b203d225803e2642fe185024ad"
        },
        "date": 1749415710630,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 336.2,
            "unit": "ns/op\t     110 B/op\t       6 allocs/op",
            "extra": "3306169 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 336.2,
            "unit": "ns/op",
            "extra": "3306169 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 110,
            "unit": "B/op",
            "extra": "3306169 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3306169 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 398.5,
            "unit": "ns/op\t     115 B/op\t       7 allocs/op",
            "extra": "2825077 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 398.5,
            "unit": "ns/op",
            "extra": "2825077 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 115,
            "unit": "B/op",
            "extra": "2825077 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2825077 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 77.28,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "15267880 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 77.28,
            "unit": "ns/op",
            "extra": "15267880 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "15267880 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "15267880 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 129.2,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "7925896 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 129.2,
            "unit": "ns/op",
            "extra": "7925896 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "7925896 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7925896 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 171.2,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "7054849 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 171.2,
            "unit": "ns/op",
            "extra": "7054849 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "7054849 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7054849 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 343.6,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3047736 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 343.6,
            "unit": "ns/op",
            "extra": "3047736 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3047736 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3047736 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 712.4,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1652236 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 712.4,
            "unit": "ns/op",
            "extra": "1652236 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1652236 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1652236 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 272.9,
            "unit": "ns/op\t     139 B/op\t       3 allocs/op",
            "extra": "3927649 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 272.9,
            "unit": "ns/op",
            "extra": "3927649 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 139,
            "unit": "B/op",
            "extra": "3927649 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3927649 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 310.1,
            "unit": "ns/op\t     147 B/op\t       3 allocs/op",
            "extra": "3759624 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 310.1,
            "unit": "ns/op",
            "extra": "3759624 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 147,
            "unit": "B/op",
            "extra": "3759624 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3759624 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 83.28,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "12956042 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 83.28,
            "unit": "ns/op",
            "extra": "12956042 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "12956042 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "12956042 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 110.6,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "9571738 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 110.6,
            "unit": "ns/op",
            "extra": "9571738 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "9571738 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9571738 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 707.6,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1678347 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 707.6,
            "unit": "ns/op",
            "extra": "1678347 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1678347 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1678347 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1704,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "722218 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1704,
            "unit": "ns/op",
            "extra": "722218 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "722218 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "722218 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3967,
            "unit": "ns/op\t      28 B/op\t       0 allocs/op",
            "extra": "297907 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3967,
            "unit": "ns/op",
            "extra": "297907 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 28,
            "unit": "B/op",
            "extra": "297907 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "297907 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "a4a934afbca186c710d41bf04f9360d30f04974f",
          "message": "make-lock-free-key-generic",
          "timestamp": "2025-06-08T18:58:43Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/16/commits/a4a934afbca186c710d41bf04f9360d30f04974f"
        },
        "date": 1749416718376,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 345,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3466588 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 345,
            "unit": "ns/op",
            "extra": "3466588 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3466588 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3466588 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 402.6,
            "unit": "ns/op\t     115 B/op\t       7 allocs/op",
            "extra": "3084262 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 402.6,
            "unit": "ns/op",
            "extra": "3084262 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 115,
            "unit": "B/op",
            "extra": "3084262 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "3084262 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 78.04,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "15505057 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 78.04,
            "unit": "ns/op",
            "extra": "15505057 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "15505057 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "15505057 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 109.9,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10272181 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 109.9,
            "unit": "ns/op",
            "extra": "10272181 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10272181 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10272181 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 223.1,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "5344180 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 223.1,
            "unit": "ns/op",
            "extra": "5344180 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "5344180 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5344180 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 447.9,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "2508214 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 447.9,
            "unit": "ns/op",
            "extra": "2508214 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "2508214 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "2508214 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 870.3,
            "unit": "ns/op\t       6 B/op\t       0 allocs/op",
            "extra": "1301871 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 870.3,
            "unit": "ns/op",
            "extra": "1301871 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 6,
            "unit": "B/op",
            "extra": "1301871 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1301871 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 281,
            "unit": "ns/op\t     135 B/op\t       3 allocs/op",
            "extra": "4137072 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 281,
            "unit": "ns/op",
            "extra": "4137072 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 135,
            "unit": "B/op",
            "extra": "4137072 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4137072 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 308.6,
            "unit": "ns/op\t     146 B/op\t       3 allocs/op",
            "extra": "3825303 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 308.6,
            "unit": "ns/op",
            "extra": "3825303 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 146,
            "unit": "B/op",
            "extra": "3825303 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3825303 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 87.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "11894476 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 87.4,
            "unit": "ns/op",
            "extra": "11894476 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "11894476 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11894476 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 119.5,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "9113971 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 119.5,
            "unit": "ns/op",
            "extra": "9113971 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "9113971 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9113971 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 698.1,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1687610 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 698.1,
            "unit": "ns/op",
            "extra": "1687610 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1687610 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1687610 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1667,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "709627 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1667,
            "unit": "ns/op",
            "extra": "709627 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "709627 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "709627 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3917,
            "unit": "ns/op\t      28 B/op\t       0 allocs/op",
            "extra": "304657 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3917,
            "unit": "ns/op",
            "extra": "304657 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 28,
            "unit": "B/op",
            "extra": "304657 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "304657 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "cdfbfc1678de18e91b02f5db823ba8054eead864",
          "message": "make-lock-free-key-generic",
          "timestamp": "2025-06-08T18:58:43Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/16/commits/cdfbfc1678de18e91b02f5db823ba8054eead864"
        },
        "date": 1749417488169,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 330.9,
            "unit": "ns/op\t     110 B/op\t       6 allocs/op",
            "extra": "3402848 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 330.9,
            "unit": "ns/op",
            "extra": "3402848 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 110,
            "unit": "B/op",
            "extra": "3402848 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3402848 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 371.6,
            "unit": "ns/op\t     115 B/op\t       7 allocs/op",
            "extra": "2965539 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 371.6,
            "unit": "ns/op",
            "extra": "2965539 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 115,
            "unit": "B/op",
            "extra": "2965539 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2965539 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 76.44,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "15557338 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 76.44,
            "unit": "ns/op",
            "extra": "15557338 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "15557338 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "15557338 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 106.5,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10143338 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 106.5,
            "unit": "ns/op",
            "extra": "10143338 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10143338 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10143338 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 223.3,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "4739913 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 223.3,
            "unit": "ns/op",
            "extra": "4739913 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "4739913 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4739913 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 448.1,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "2493474 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 448.1,
            "unit": "ns/op",
            "extra": "2493474 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "2493474 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "2493474 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 929.4,
            "unit": "ns/op\t       6 B/op\t       0 allocs/op",
            "extra": "1277482 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 929.4,
            "unit": "ns/op",
            "extra": "1277482 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 6,
            "unit": "B/op",
            "extra": "1277482 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1277482 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 298.4,
            "unit": "ns/op\t     150 B/op\t       3 allocs/op",
            "extra": "4373187 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 298.4,
            "unit": "ns/op",
            "extra": "4373187 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 150,
            "unit": "B/op",
            "extra": "4373187 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4373187 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 286.2,
            "unit": "ns/op\t     142 B/op\t       3 allocs/op",
            "extra": "3969646 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 286.2,
            "unit": "ns/op",
            "extra": "3969646 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 142,
            "unit": "B/op",
            "extra": "3969646 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3969646 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 79.93,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13565329 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 79.93,
            "unit": "ns/op",
            "extra": "13565329 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13565329 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13565329 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 108.5,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "9900712 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 108.5,
            "unit": "ns/op",
            "extra": "9900712 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "9900712 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9900712 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 700,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1684557 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 700,
            "unit": "ns/op",
            "extra": "1684557 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1684557 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1684557 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1670,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "711381 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1670,
            "unit": "ns/op",
            "extra": "711381 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "711381 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "711381 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3911,
            "unit": "ns/op\t      28 B/op\t       0 allocs/op",
            "extra": "301340 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3911,
            "unit": "ns/op",
            "extra": "301340 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 28,
            "unit": "B/op",
            "extra": "301340 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "301340 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "seth@oshers.com",
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0633acd86c0ebef94c1fd4865475ed8373f2ed5",
          "message": "Merge pull request #16 from pilotso11/make-lock-free-key-generic\n\nmake-lock-free-key-generic",
          "timestamp": "2025-06-08T22:18:25+01:00",
          "tree_id": "c52291814e269f975580544e134b103a8479010e",
          "url": "https://github.com/pilotso11/lazywritercache/commit/e0633acd86c0ebef94c1fd4865475ed8373f2ed5"
        },
        "date": 1749417556158,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 334.7,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3554454 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 334.7,
            "unit": "ns/op",
            "extra": "3554454 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3554454 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3554454 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 400.8,
            "unit": "ns/op\t     115 B/op\t       7 allocs/op",
            "extra": "2982651 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 400.8,
            "unit": "ns/op",
            "extra": "2982651 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 115,
            "unit": "B/op",
            "extra": "2982651 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2982651 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 76.07,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "15633722 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 76.07,
            "unit": "ns/op",
            "extra": "15633722 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "15633722 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "15633722 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 107.7,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10523415 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 107.7,
            "unit": "ns/op",
            "extra": "10523415 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10523415 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10523415 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 226.6,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "5539122 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 226.6,
            "unit": "ns/op",
            "extra": "5539122 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "5539122 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5539122 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 438.9,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "2524368 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 438.9,
            "unit": "ns/op",
            "extra": "2524368 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "2524368 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "2524368 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 864.5,
            "unit": "ns/op\t       6 B/op\t       0 allocs/op",
            "extra": "1263229 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 864.5,
            "unit": "ns/op",
            "extra": "1263229 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 6,
            "unit": "B/op",
            "extra": "1263229 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1263229 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 261.9,
            "unit": "ns/op\t     137 B/op\t       3 allocs/op",
            "extra": "4017957 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 261.9,
            "unit": "ns/op",
            "extra": "4017957 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 137,
            "unit": "B/op",
            "extra": "4017957 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4017957 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 285.1,
            "unit": "ns/op\t     142 B/op\t       3 allocs/op",
            "extra": "3996591 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 285.1,
            "unit": "ns/op",
            "extra": "3996591 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 142,
            "unit": "B/op",
            "extra": "3996591 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3996591 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 80.29,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13149711 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 80.29,
            "unit": "ns/op",
            "extra": "13149711 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13149711 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13149711 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 108.6,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "10058145 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 108.6,
            "unit": "ns/op",
            "extra": "10058145 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "10058145 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10058145 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 708,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1695428 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 708,
            "unit": "ns/op",
            "extra": "1695428 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1695428 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1695428 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1664,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "713644 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1664,
            "unit": "ns/op",
            "extra": "713644 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "713644 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "713644 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3880,
            "unit": "ns/op\t      27 B/op\t       0 allocs/op",
            "extra": "307135 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3880,
            "unit": "ns/op",
            "extra": "307135 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 27,
            "unit": "B/op",
            "extra": "307135 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "307135 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "de4f19ccb0b03b3147d1dd74a477477392921621",
          "message": "ci: grant contents:write so benchmark push stops failing CI",
          "timestamp": "2025-06-08T21:18:29Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/19/commits/de4f19ccb0b03b3147d1dd74a477477392921621"
        },
        "date": 1785961304119,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 337.1,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3435345 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 337.1,
            "unit": "ns/op",
            "extra": "3435345 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3435345 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3435345 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 406.9,
            "unit": "ns/op\t     116 B/op\t       7 allocs/op",
            "extra": "2698258 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 406.9,
            "unit": "ns/op",
            "extra": "2698258 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 116,
            "unit": "B/op",
            "extra": "2698258 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2698258 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 76.17,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "15450686 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 76.17,
            "unit": "ns/op",
            "extra": "15450686 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "15450686 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "15450686 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 98.04,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "11160237 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 98.04,
            "unit": "ns/op",
            "extra": "11160237 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "11160237 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11160237 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 153.8,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "7748881 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 153.8,
            "unit": "ns/op",
            "extra": "7748881 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "7748881 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7748881 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 309.9,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3498058 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 309.9,
            "unit": "ns/op",
            "extra": "3498058 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3498058 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3498058 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 614.7,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1840945 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 614.7,
            "unit": "ns/op",
            "extra": "1840945 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1840945 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1840945 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 265.9,
            "unit": "ns/op\t     134 B/op\t       3 allocs/op",
            "extra": "4187307 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 265.9,
            "unit": "ns/op",
            "extra": "4187307 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 134,
            "unit": "B/op",
            "extra": "4187307 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4187307 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 288.5,
            "unit": "ns/op\t     155 B/op\t       3 allocs/op",
            "extra": "4312266 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 288.5,
            "unit": "ns/op",
            "extra": "4312266 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 155,
            "unit": "B/op",
            "extra": "4312266 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4312266 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 80.07,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13162274 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 80.07,
            "unit": "ns/op",
            "extra": "13162274 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13162274 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13162274 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 103,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "11059286 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 103,
            "unit": "ns/op",
            "extra": "11059286 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "11059286 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11059286 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 649.3,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1806188 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 649.3,
            "unit": "ns/op",
            "extra": "1806188 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1806188 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1806188 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1509,
            "unit": "ns/op\t      10 B/op\t       0 allocs/op",
            "extra": "795560 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1509,
            "unit": "ns/op",
            "extra": "795560 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 10,
            "unit": "B/op",
            "extra": "795560 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "795560 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3676,
            "unit": "ns/op\t      26 B/op\t       0 allocs/op",
            "extra": "328197 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3676,
            "unit": "ns/op",
            "extra": "328197 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 26,
            "unit": "B/op",
            "extra": "328197 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "328197 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "dc83671c3dd52848e5a29d273470425336ac10d3",
          "message": "Bump tj-actions/verify-changed-files from 16 to 17 in /.github/workflows",
          "timestamp": "2026-08-05T20:22:35Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/15/commits/dc83671c3dd52848e5a29d273470425336ac10d3"
        },
        "date": 1785961478899,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 435.5,
            "unit": "ns/op\t     110 B/op\t       6 allocs/op",
            "extra": "2781184 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 435.5,
            "unit": "ns/op",
            "extra": "2781184 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 110,
            "unit": "B/op",
            "extra": "2781184 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "2781184 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 598,
            "unit": "ns/op\t     118 B/op\t       7 allocs/op",
            "extra": "1949173 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 598,
            "unit": "ns/op",
            "extra": "1949173 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 118,
            "unit": "B/op",
            "extra": "1949173 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1949173 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 74.01,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "17194910 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 74.01,
            "unit": "ns/op",
            "extra": "17194910 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "17194910 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "17194910 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 204.8,
            "unit": "ns/op\t       6 B/op\t       0 allocs/op",
            "extra": "6160254 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 204.8,
            "unit": "ns/op",
            "extra": "6160254 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 6,
            "unit": "B/op",
            "extra": "6160254 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "6160254 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 276.9,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "4301875 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 276.9,
            "unit": "ns/op",
            "extra": "4301875 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "4301875 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4301875 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 552.8,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1888328 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 552.8,
            "unit": "ns/op",
            "extra": "1888328 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1888328 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1888328 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 1096,
            "unit": "ns/op\t       8 B/op\t       0 allocs/op",
            "extra": "1016914 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 1096,
            "unit": "ns/op",
            "extra": "1016914 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 8,
            "unit": "B/op",
            "extra": "1016914 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1016914 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 297.8,
            "unit": "ns/op\t     141 B/op\t       3 allocs/op",
            "extra": "3837411 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 297.8,
            "unit": "ns/op",
            "extra": "3837411 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 141,
            "unit": "B/op",
            "extra": "3837411 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3837411 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 469.5,
            "unit": "ns/op\t     153 B/op\t       3 allocs/op",
            "extra": "2332020 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 469.5,
            "unit": "ns/op",
            "extra": "2332020 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 153,
            "unit": "B/op",
            "extra": "2332020 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "2332020 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 68.12,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "16783818 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 68.12,
            "unit": "ns/op",
            "extra": "16783818 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "16783818 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "16783818 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 140,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "7394776 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 140,
            "unit": "ns/op",
            "extra": "7394776 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "7394776 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7394776 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 893.8,
            "unit": "ns/op\t       6 B/op\t       0 allocs/op",
            "extra": "1378946 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 893.8,
            "unit": "ns/op",
            "extra": "1378946 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 6,
            "unit": "B/op",
            "extra": "1378946 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1378946 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 2362,
            "unit": "ns/op\t      17 B/op\t       0 allocs/op",
            "extra": "489927 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 2362,
            "unit": "ns/op",
            "extra": "489927 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 17,
            "unit": "B/op",
            "extra": "489927 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "489927 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 6564,
            "unit": "ns/op\t      46 B/op\t       0 allocs/op",
            "extra": "185151 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 6564,
            "unit": "ns/op",
            "extra": "185151 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 46,
            "unit": "B/op",
            "extra": "185151 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "185151 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "bf30ea5f88c76594b6e25978a80c6db8e6e01343",
          "message": "Bump golang.org/x/crypto from 0.39.0 to 0.52.0",
          "timestamp": "2026-08-05T20:22:35Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/18/commits/bf30ea5f88c76594b6e25978a80c6db8e6e01343"
        },
        "date": 1785961481058,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 325.5,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3619884 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 325.5,
            "unit": "ns/op",
            "extra": "3619884 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3619884 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3619884 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 407,
            "unit": "ns/op\t     115 B/op\t       7 allocs/op",
            "extra": "2850034 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 407,
            "unit": "ns/op",
            "extra": "2850034 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 115,
            "unit": "B/op",
            "extra": "2850034 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2850034 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 69.59,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "16647001 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 69.59,
            "unit": "ns/op",
            "extra": "16647001 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "16647001 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "16647001 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 105.8,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10233643 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 105.8,
            "unit": "ns/op",
            "extra": "10233643 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10233643 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10233643 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 187.1,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "5459892 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 187.1,
            "unit": "ns/op",
            "extra": "5459892 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "5459892 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5459892 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 367.8,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "2947761 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 367.8,
            "unit": "ns/op",
            "extra": "2947761 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "2947761 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "2947761 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 740.8,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1486914 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 740.8,
            "unit": "ns/op",
            "extra": "1486914 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1486914 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1486914 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 256.7,
            "unit": "ns/op\t     144 B/op\t       3 allocs/op",
            "extra": "4665025 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 256.7,
            "unit": "ns/op",
            "extra": "4665025 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 144,
            "unit": "B/op",
            "extra": "4665025 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4665025 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 295.7,
            "unit": "ns/op\t     140 B/op\t       3 allocs/op",
            "extra": "4062834 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 295.7,
            "unit": "ns/op",
            "extra": "4062834 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 140,
            "unit": "B/op",
            "extra": "4062834 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4062834 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 65.92,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "16398841 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 65.92,
            "unit": "ns/op",
            "extra": "16398841 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "16398841 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "16398841 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 95.7,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "11631133 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 95.7,
            "unit": "ns/op",
            "extra": "11631133 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "11631133 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11631133 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 617.9,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1908181 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 617.9,
            "unit": "ns/op",
            "extra": "1908181 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1908181 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1908181 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1466,
            "unit": "ns/op\t      10 B/op\t       0 allocs/op",
            "extra": "812832 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1466,
            "unit": "ns/op",
            "extra": "812832 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 10,
            "unit": "B/op",
            "extra": "812832 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "812832 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3717,
            "unit": "ns/op\t      26 B/op\t       0 allocs/op",
            "extra": "328722 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3717,
            "unit": "ns/op",
            "extra": "328722 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 26,
            "unit": "B/op",
            "extra": "328722 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "328722 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c7c1cd75f7e8eb90de26e19faaff4450af7e5276",
          "message": "Bump golang.org/x/crypto from 0.39.0 to 0.52.0 (#18)\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.39.0 to 0.52.0.\n- [Commits](https://github.com/golang/crypto/compare/v0.39.0...v0.52.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/crypto\n  dependency-version: 0.45.0\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-05T21:45:21+01:00",
          "tree_id": "c4a2281e0b4ae46245b6dd208538f2c38e41f6aa",
          "url": "https://github.com/pilotso11/lazywritercache/commit/c7c1cd75f7e8eb90de26e19faaff4450af7e5276"
        },
        "date": 1785962818046,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 343.6,
            "unit": "ns/op\t     110 B/op\t       6 allocs/op",
            "extra": "3313660 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 343.6,
            "unit": "ns/op",
            "extra": "3313660 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 110,
            "unit": "B/op",
            "extra": "3313660 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3313660 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 379.3,
            "unit": "ns/op\t     115 B/op\t       7 allocs/op",
            "extra": "2967076 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 379.3,
            "unit": "ns/op",
            "extra": "2967076 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 115,
            "unit": "B/op",
            "extra": "2967076 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2967076 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 72.58,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "16340761 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 72.58,
            "unit": "ns/op",
            "extra": "16340761 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "16340761 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "16340761 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 92.22,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "12607718 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 92.22,
            "unit": "ns/op",
            "extra": "12607718 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "12607718 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "12607718 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 215.6,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "5563003 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 215.6,
            "unit": "ns/op",
            "extra": "5563003 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "5563003 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5563003 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 431.9,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "2393868 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 431.9,
            "unit": "ns/op",
            "extra": "2393868 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "2393868 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "2393868 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 856,
            "unit": "ns/op\t       6 B/op\t       0 allocs/op",
            "extra": "1331906 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 856,
            "unit": "ns/op",
            "extra": "1331906 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 6,
            "unit": "B/op",
            "extra": "1331906 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1331906 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 276,
            "unit": "ns/op\t     152 B/op\t       3 allocs/op",
            "extra": "4292946 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 276,
            "unit": "ns/op",
            "extra": "4292946 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 152,
            "unit": "B/op",
            "extra": "4292946 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4292946 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 292.8,
            "unit": "ns/op\t     143 B/op\t       3 allocs/op",
            "extra": "3942842 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 292.8,
            "unit": "ns/op",
            "extra": "3942842 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 143,
            "unit": "B/op",
            "extra": "3942842 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3942842 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 80.87,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13359246 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 80.87,
            "unit": "ns/op",
            "extra": "13359246 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13359246 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13359246 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 103.4,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10498797 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 103.4,
            "unit": "ns/op",
            "extra": "10498797 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10498797 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10498797 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 644.2,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1821472 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 644.2,
            "unit": "ns/op",
            "extra": "1821472 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1821472 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1821472 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1466,
            "unit": "ns/op\t      10 B/op\t       0 allocs/op",
            "extra": "817120 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1466,
            "unit": "ns/op",
            "extra": "817120 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 10,
            "unit": "B/op",
            "extra": "817120 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "817120 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3617,
            "unit": "ns/op\t      25 B/op\t       0 allocs/op",
            "extra": "332354 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3617,
            "unit": "ns/op",
            "extra": "332354 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 25,
            "unit": "B/op",
            "extra": "332354 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "332354 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "79f74185ee205260998b46d3af2c1b6cdf9e2ea9",
          "message": "Bump github.com/jackc/pgx/v5 from 5.7.5 to 5.9.2",
          "timestamp": "2026-08-05T20:45:40Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/20/commits/79f74185ee205260998b46d3af2c1b6cdf9e2ea9"
        },
        "date": 1785962936780,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 388.3,
            "unit": "ns/op\t     110 B/op\t       6 allocs/op",
            "extra": "2968404 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 388.3,
            "unit": "ns/op",
            "extra": "2968404 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 110,
            "unit": "B/op",
            "extra": "2968404 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "2968404 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 589.6,
            "unit": "ns/op\t     118 B/op\t       7 allocs/op",
            "extra": "2080516 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 589.6,
            "unit": "ns/op",
            "extra": "2080516 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 118,
            "unit": "B/op",
            "extra": "2080516 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2080516 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 82.26,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "14985027 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 82.26,
            "unit": "ns/op",
            "extra": "14985027 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "14985027 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "14985027 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 309.1,
            "unit": "ns/op\t      10 B/op\t       0 allocs/op",
            "extra": "3649916 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 309.1,
            "unit": "ns/op",
            "extra": "3649916 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 10,
            "unit": "B/op",
            "extra": "3649916 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3649916 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 217,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "5470851 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 217,
            "unit": "ns/op",
            "extra": "5470851 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "5470851 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5470851 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 441.3,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "2470832 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 441.3,
            "unit": "ns/op",
            "extra": "2470832 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "2470832 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "2470832 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 867.9,
            "unit": "ns/op\t       6 B/op\t       0 allocs/op",
            "extra": "1307138 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 867.9,
            "unit": "ns/op",
            "extra": "1307138 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 6,
            "unit": "B/op",
            "extra": "1307138 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1307138 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 284.8,
            "unit": "ns/op\t     135 B/op\t       3 allocs/op",
            "extra": "4154418 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 284.8,
            "unit": "ns/op",
            "extra": "4154418 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 135,
            "unit": "B/op",
            "extra": "4154418 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4154418 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 452.2,
            "unit": "ns/op\t     142 B/op\t       3 allocs/op",
            "extra": "2600643 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 452.2,
            "unit": "ns/op",
            "extra": "2600643 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 142,
            "unit": "B/op",
            "extra": "2600643 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "2600643 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 80.94,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "12610602 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 80.94,
            "unit": "ns/op",
            "extra": "12610602 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "12610602 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "12610602 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 195.5,
            "unit": "ns/op\t       7 B/op\t       0 allocs/op",
            "extra": "5171553 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 195.5,
            "unit": "ns/op",
            "extra": "5171553 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 7,
            "unit": "B/op",
            "extra": "5171553 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5171553 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 668.3,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1760680 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 668.3,
            "unit": "ns/op",
            "extra": "1760680 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1760680 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1760680 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1553,
            "unit": "ns/op\t      10 B/op\t       0 allocs/op",
            "extra": "786459 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1553,
            "unit": "ns/op",
            "extra": "786459 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 10,
            "unit": "B/op",
            "extra": "786459 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "786459 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3851,
            "unit": "ns/op\t      27 B/op\t       0 allocs/op",
            "extra": "315009 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3851,
            "unit": "ns/op",
            "extra": "315009 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 27,
            "unit": "B/op",
            "extra": "315009 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "315009 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "a2cc37528948c246849af264c4d0408fb540e3f9",
          "message": "Bump tj-actions/verify-changed-files from 16 to 17 in /.github/workflows",
          "timestamp": "2026-08-05T20:45:40Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/15/commits/a2cc37528948c246849af264c4d0408fb540e3f9"
        },
        "date": 1785964203728,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 343.3,
            "unit": "ns/op\t     110 B/op\t       6 allocs/op",
            "extra": "3400953 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 343.3,
            "unit": "ns/op",
            "extra": "3400953 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 110,
            "unit": "B/op",
            "extra": "3400953 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3400953 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 389.1,
            "unit": "ns/op\t     115 B/op\t       7 allocs/op",
            "extra": "2843902 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 389.1,
            "unit": "ns/op",
            "extra": "2843902 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 115,
            "unit": "B/op",
            "extra": "2843902 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2843902 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 76.96,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "16049365 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 76.96,
            "unit": "ns/op",
            "extra": "16049365 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "16049365 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "16049365 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 96.84,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "11040494 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 96.84,
            "unit": "ns/op",
            "extra": "11040494 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "11040494 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11040494 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 227.1,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "5663664 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 227.1,
            "unit": "ns/op",
            "extra": "5663664 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "5663664 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5663664 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 444,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "2478930 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 444,
            "unit": "ns/op",
            "extra": "2478930 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "2478930 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "2478930 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 886.4,
            "unit": "ns/op\t       6 B/op\t       0 allocs/op",
            "extra": "1315160 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 886.4,
            "unit": "ns/op",
            "extra": "1315160 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 6,
            "unit": "B/op",
            "extra": "1315160 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1315160 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 283.4,
            "unit": "ns/op\t     150 B/op\t       3 allocs/op",
            "extra": "4378750 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 283.4,
            "unit": "ns/op",
            "extra": "4378750 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 150,
            "unit": "B/op",
            "extra": "4378750 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4378750 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 277.8,
            "unit": "ns/op\t     143 B/op\t       3 allocs/op",
            "extra": "3930477 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 277.8,
            "unit": "ns/op",
            "extra": "3930477 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 143,
            "unit": "B/op",
            "extra": "3930477 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3930477 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 82.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13205233 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 82.6,
            "unit": "ns/op",
            "extra": "13205233 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13205233 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13205233 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 105.8,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10439692 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 105.8,
            "unit": "ns/op",
            "extra": "10439692 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10439692 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10439692 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 639,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1832672 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 639,
            "unit": "ns/op",
            "extra": "1832672 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1832672 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1832672 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1481,
            "unit": "ns/op\t      10 B/op\t       0 allocs/op",
            "extra": "819308 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1481,
            "unit": "ns/op",
            "extra": "819308 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 10,
            "unit": "B/op",
            "extra": "819308 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "819308 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3599,
            "unit": "ns/op\t      26 B/op\t       0 allocs/op",
            "extra": "326416 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3599,
            "unit": "ns/op",
            "extra": "326416 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 26,
            "unit": "B/op",
            "extra": "326416 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "326416 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fa74094bffff330b9c2ec64782e4b600530e924c",
          "message": "Bump tj-actions/verify-changed-files from 16 to 17 in /.github/workflows (#15)\n\nBumps [tj-actions/verify-changed-files](https://github.com/tj-actions/verify-changed-files) from 16 to 17.\n- [Release notes](https://github.com/tj-actions/verify-changed-files/releases)\n- [Changelog](https://github.com/tj-actions/verify-changed-files/blob/main/HISTORY.md)\n- [Commits](https://github.com/tj-actions/verify-changed-files/compare/v16...v17)\n\n---\nupdated-dependencies:\n- dependency-name: tj-actions/verify-changed-files\n  dependency-version: '17'\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-05T22:10:25+01:00",
          "tree_id": "ae421fa5ddeb55ca11518cba9f13735c504abe6d",
          "url": "https://github.com/pilotso11/lazywritercache/commit/fa74094bffff330b9c2ec64782e4b600530e924c"
        },
        "date": 1785964291728,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 345.1,
            "unit": "ns/op\t     110 B/op\t       6 allocs/op",
            "extra": "3296731 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 345.1,
            "unit": "ns/op",
            "extra": "3296731 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 110,
            "unit": "B/op",
            "extra": "3296731 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3296731 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 407,
            "unit": "ns/op\t     116 B/op\t       7 allocs/op",
            "extra": "2632066 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 407,
            "unit": "ns/op",
            "extra": "2632066 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 116,
            "unit": "B/op",
            "extra": "2632066 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2632066 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 74.44,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "15885087 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 74.44,
            "unit": "ns/op",
            "extra": "15885087 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "15885087 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "15885087 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 100.9,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10069426 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 100.9,
            "unit": "ns/op",
            "extra": "10069426 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10069426 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10069426 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 222.9,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "4926702 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 222.9,
            "unit": "ns/op",
            "extra": "4926702 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "4926702 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4926702 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 448.5,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "2486296 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 448.5,
            "unit": "ns/op",
            "extra": "2486296 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "2486296 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "2486296 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 852.5,
            "unit": "ns/op\t       6 B/op\t       0 allocs/op",
            "extra": "1337906 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 852.5,
            "unit": "ns/op",
            "extra": "1337906 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 6,
            "unit": "B/op",
            "extra": "1337906 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1337906 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 290.2,
            "unit": "ns/op\t     151 B/op\t       3 allocs/op",
            "extra": "4318194 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 290.2,
            "unit": "ns/op",
            "extra": "4318194 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 151,
            "unit": "B/op",
            "extra": "4318194 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4318194 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 289.3,
            "unit": "ns/op\t     146 B/op\t       3 allocs/op",
            "extra": "3822853 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 289.3,
            "unit": "ns/op",
            "extra": "3822853 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 146,
            "unit": "B/op",
            "extra": "3822853 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3822853 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 82.46,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13315628 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 82.46,
            "unit": "ns/op",
            "extra": "13315628 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13315628 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13315628 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 104.7,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10190906 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 104.7,
            "unit": "ns/op",
            "extra": "10190906 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10190906 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10190906 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 651,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1842376 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 651,
            "unit": "ns/op",
            "extra": "1842376 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1842376 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1842376 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1492,
            "unit": "ns/op\t      10 B/op\t       0 allocs/op",
            "extra": "810825 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1492,
            "unit": "ns/op",
            "extra": "810825 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 10,
            "unit": "B/op",
            "extra": "810825 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "810825 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3648,
            "unit": "ns/op\t      30 B/op\t       0 allocs/op",
            "extra": "276213 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3648,
            "unit": "ns/op",
            "extra": "276213 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 30,
            "unit": "B/op",
            "extra": "276213 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "276213 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "79f74185ee205260998b46d3af2c1b6cdf9e2ea9",
          "message": "Bump github.com/jackc/pgx/v5 from 5.7.5 to 5.9.2",
          "timestamp": "2026-08-05T20:45:40Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/20/commits/79f74185ee205260998b46d3af2c1b6cdf9e2ea9"
        },
        "date": 1785964568194,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 339.8,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3453614 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 339.8,
            "unit": "ns/op",
            "extra": "3453614 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3453614 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3453614 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 428.1,
            "unit": "ns/op\t     116 B/op\t       7 allocs/op",
            "extra": "2736354 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 428.1,
            "unit": "ns/op",
            "extra": "2736354 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 116,
            "unit": "B/op",
            "extra": "2736354 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2736354 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 68.57,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "17739252 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 68.57,
            "unit": "ns/op",
            "extra": "17739252 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "17739252 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "17739252 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 116.8,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10488645 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 116.8,
            "unit": "ns/op",
            "extra": "10488645 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10488645 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10488645 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 179.9,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "5685108 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 179.9,
            "unit": "ns/op",
            "extra": "5685108 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "5685108 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5685108 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 355.6,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3129424 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 355.6,
            "unit": "ns/op",
            "extra": "3129424 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3129424 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3129424 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 744.8,
            "unit": "ns/op\t       5 B/op\t       0 allocs/op",
            "extra": "1500050 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 744.8,
            "unit": "ns/op",
            "extra": "1500050 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 5,
            "unit": "B/op",
            "extra": "1500050 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1500050 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 262.2,
            "unit": "ns/op\t     147 B/op\t       3 allocs/op",
            "extra": "4487546 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 262.2,
            "unit": "ns/op",
            "extra": "4487546 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 147,
            "unit": "B/op",
            "extra": "4487546 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4487546 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 295.4,
            "unit": "ns/op\t     142 B/op\t       3 allocs/op",
            "extra": "3966416 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 295.4,
            "unit": "ns/op",
            "extra": "3966416 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 142,
            "unit": "B/op",
            "extra": "3966416 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3966416 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 66.27,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "15770107 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 66.27,
            "unit": "ns/op",
            "extra": "15770107 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "15770107 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "15770107 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 102.3,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "11330239 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 102.3,
            "unit": "ns/op",
            "extra": "11330239 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "11330239 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11330239 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 609.7,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1929531 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 609.7,
            "unit": "ns/op",
            "extra": "1929531 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1929531 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1929531 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1492,
            "unit": "ns/op\t      12 B/op\t       0 allocs/op",
            "extra": "699124 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1492,
            "unit": "ns/op",
            "extra": "699124 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 12,
            "unit": "B/op",
            "extra": "699124 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "699124 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3634,
            "unit": "ns/op\t      26 B/op\t       0 allocs/op",
            "extra": "326905 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3634,
            "unit": "ns/op",
            "extra": "326905 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 26,
            "unit": "B/op",
            "extra": "326905 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "326905 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "8332d876f30b2d82bf3209d24dc94e4c81cd65df",
          "message": "Bump golang.org/x/text from 0.37.0 to 0.39.0",
          "timestamp": "2026-08-05T21:17:30Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/21/commits/8332d876f30b2d82bf3209d24dc94e4c81cd65df"
        },
        "date": 1798783492916,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 284,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3933082 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 284,
            "unit": "ns/op",
            "extra": "3933082 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3933082 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3933082 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 328.2,
            "unit": "ns/op\t     114 B/op\t       7 allocs/op",
            "extra": "3430047 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 328.2,
            "unit": "ns/op",
            "extra": "3430047 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 114,
            "unit": "B/op",
            "extra": "3430047 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "3430047 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 55.65,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "21505928 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 55.65,
            "unit": "ns/op",
            "extra": "21505928 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "21505928 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "21505928 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 100.4,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "11119263 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 100.4,
            "unit": "ns/op",
            "extra": "11119263 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "11119263 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11119263 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 355.1,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3276055 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 355.1,
            "unit": "ns/op",
            "extra": "3276055 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3276055 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3276055 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 392.3,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "2773827 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 392.3,
            "unit": "ns/op",
            "extra": "2773827 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "2773827 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "2773827 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 777.7,
            "unit": "ns/op\t       6 B/op\t       0 allocs/op",
            "extra": "1400853 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 777.7,
            "unit": "ns/op",
            "extra": "1400853 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 6,
            "unit": "B/op",
            "extra": "1400853 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1400853 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 218.2,
            "unit": "ns/op\t     152 B/op\t       3 allocs/op",
            "extra": "5317334 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 218.2,
            "unit": "ns/op",
            "extra": "5317334 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 152,
            "unit": "B/op",
            "extra": "5317334 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5317334 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 229.8,
            "unit": "ns/op\t     140 B/op\t       3 allocs/op",
            "extra": "5063390 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 229.8,
            "unit": "ns/op",
            "extra": "5063390 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 140,
            "unit": "B/op",
            "extra": "5063390 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5063390 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 48.71,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "25497850 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 48.71,
            "unit": "ns/op",
            "extra": "25497850 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "25497850 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "25497850 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 91.04,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "13131566 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 91.04,
            "unit": "ns/op",
            "extra": "13131566 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "13131566 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13131566 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 545.4,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "2093419 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 545.4,
            "unit": "ns/op",
            "extra": "2093419 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "2093419 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "2093419 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1782,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "714033 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1782,
            "unit": "ns/op",
            "extra": "714033 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "714033 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "714033 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 5353,
            "unit": "ns/op\t      37 B/op\t       0 allocs/op",
            "extra": "226180 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 5353,
            "unit": "ns/op",
            "extra": "226180 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 37,
            "unit": "B/op",
            "extra": "226180 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "226180 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "3045a09d471a1871405e23f7f18c9ffb194f73d8",
          "message": "Bump golang.org/x/text from 0.37.0 to 0.39.0",
          "timestamp": "2026-08-05T21:17:30Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/21/commits/3045a09d471a1871405e23f7f18c9ffb194f73d8"
        },
        "date": 1798820479026,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 287.6,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "3851832 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 287.6,
            "unit": "ns/op",
            "extra": "3851832 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "3851832 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "3851832 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 358.8,
            "unit": "ns/op\t     114 B/op\t       7 allocs/op",
            "extra": "3284811 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 358.8,
            "unit": "ns/op",
            "extra": "3284811 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 114,
            "unit": "B/op",
            "extra": "3284811 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "3284811 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 58.82,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "20054586 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 58.82,
            "unit": "ns/op",
            "extra": "20054586 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "20054586 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "20054586 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 109,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10193587 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 109,
            "unit": "ns/op",
            "extra": "10193587 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10193587 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10193587 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 301.4,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3701331 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 301.4,
            "unit": "ns/op",
            "extra": "3701331 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3701331 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3701331 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 612.7,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1895197 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 612.7,
            "unit": "ns/op",
            "extra": "1895197 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1895197 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1895197 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 1215,
            "unit": "ns/op\t       9 B/op\t       0 allocs/op",
            "extra": "884712 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 1215,
            "unit": "ns/op",
            "extra": "884712 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 9,
            "unit": "B/op",
            "extra": "884712 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "884712 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 216,
            "unit": "ns/op\t     137 B/op\t       3 allocs/op",
            "extra": "5030522 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 216,
            "unit": "ns/op",
            "extra": "5030522 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 137,
            "unit": "B/op",
            "extra": "5030522 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5030522 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 247.1,
            "unit": "ns/op\t     150 B/op\t       3 allocs/op",
            "extra": "4535772 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 247.1,
            "unit": "ns/op",
            "extra": "4535772 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 150,
            "unit": "B/op",
            "extra": "4535772 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4535772 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 49.78,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "25018626 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 49.78,
            "unit": "ns/op",
            "extra": "25018626 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "25018626 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "25018626 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 90.46,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "12401628 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 90.46,
            "unit": "ns/op",
            "extra": "12401628 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "12401628 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "12401628 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 622.5,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1924860 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 622.5,
            "unit": "ns/op",
            "extra": "1924860 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1924860 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1924860 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1784,
            "unit": "ns/op\t      13 B/op\t       0 allocs/op",
            "extra": "649506 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1784,
            "unit": "ns/op",
            "extra": "649506 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 13,
            "unit": "B/op",
            "extra": "649506 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "649506 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 6104,
            "unit": "ns/op\t      46 B/op\t       0 allocs/op",
            "extra": "184276 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 6104,
            "unit": "ns/op",
            "extra": "184276 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 46,
            "unit": "B/op",
            "extra": "184276 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "184276 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "committer": {
            "name": "pilotso11",
            "username": "pilotso11"
          },
          "id": "b8a96bc179d1a9c20af1faece963eaf88062a83c",
          "message": "Bump golang.org/x/text from 0.37.0 to 0.39.0",
          "timestamp": "2026-08-05T21:17:30Z",
          "url": "https://github.com/pilotso11/lazywritercache/pull/21/commits/b8a96bc179d1a9c20af1faece963eaf88062a83c"
        },
        "date": 1798820643982,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 288.4,
            "unit": "ns/op\t     109 B/op\t       6 allocs/op",
            "extra": "4005847 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 288.4,
            "unit": "ns/op",
            "extra": "4005847 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 109,
            "unit": "B/op",
            "extra": "4005847 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "4005847 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 367.8,
            "unit": "ns/op\t     114 B/op\t       7 allocs/op",
            "extra": "3374737 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 367.8,
            "unit": "ns/op",
            "extra": "3374737 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 114,
            "unit": "B/op",
            "extra": "3374737 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "3374737 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 54.98,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "21097467 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 54.98,
            "unit": "ns/op",
            "extra": "21097467 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "21097467 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "21097467 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 99.96,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "11505856 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 99.96,
            "unit": "ns/op",
            "extra": "11505856 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "11505856 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11505856 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 320,
            "unit": "ns/op\t       2 B/op\t       0 allocs/op",
            "extra": "3515445 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 320,
            "unit": "ns/op",
            "extra": "3515445 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 2,
            "unit": "B/op",
            "extra": "3515445 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3515445 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 642.4,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1809908 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 642.4,
            "unit": "ns/op",
            "extra": "1809908 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1809908 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1809908 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 1285,
            "unit": "ns/op\t       9 B/op\t       0 allocs/op",
            "extra": "917544 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 1285,
            "unit": "ns/op",
            "extra": "917544 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 9,
            "unit": "B/op",
            "extra": "917544 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "917544 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 212.5,
            "unit": "ns/op\t     134 B/op\t       3 allocs/op",
            "extra": "5203164 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 212.5,
            "unit": "ns/op",
            "extra": "5203164 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 134,
            "unit": "B/op",
            "extra": "5203164 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5203164 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 238.4,
            "unit": "ns/op\t     144 B/op\t       3 allocs/op",
            "extra": "4809572 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 238.4,
            "unit": "ns/op",
            "extra": "4809572 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 144,
            "unit": "B/op",
            "extra": "4809572 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4809572 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 47.78,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "21498873 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 47.78,
            "unit": "ns/op",
            "extra": "21498873 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "21498873 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "21498873 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 112.4,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "10416562 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 112.4,
            "unit": "ns/op",
            "extra": "10416562 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "10416562 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10416562 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 636.7,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "2147766 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 636.7,
            "unit": "ns/op",
            "extra": "2147766 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "2147766 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "2147766 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1706,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "722619 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1706,
            "unit": "ns/op",
            "extra": "722619 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "722619 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "722619 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 5583,
            "unit": "ns/op\t      37 B/op\t       0 allocs/op",
            "extra": "226119 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 5583,
            "unit": "ns/op",
            "extra": "226119 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 37,
            "unit": "B/op",
            "extra": "226119 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "226119 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26ae74b36f730b0da5cebb1e16304b03ba223f65",
          "message": "Bump golang.org/x/text from 0.37.0 to 0.39.0 (#21)\n\nCo-authored-by: oshrevbot <developer@oshers.com>",
          "timestamp": "2027-01-01T16:24:25Z",
          "tree_id": "2746b5c111304b002b161526899e8cd2cbe22d6c",
          "url": "https://github.com/pilotso11/lazywritercache/commit/26ae74b36f730b0da5cebb1e16304b03ba223f65"
        },
        "date": 1798820759785,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCacheWriteMax20kLF",
            "value": 360.6,
            "unit": "ns/op\t     110 B/op\t       6 allocs/op",
            "extra": "2881144 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - ns/op",
            "value": 360.6,
            "unit": "ns/op",
            "extra": "2881144 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - B/op",
            "value": 110,
            "unit": "B/op",
            "extra": "2881144 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20kLF - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "2881144 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF",
            "value": 430.7,
            "unit": "ns/op\t     116 B/op\t       7 allocs/op",
            "extra": "2752094 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - ns/op",
            "value": 430.7,
            "unit": "ns/op",
            "extra": "2752094 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - B/op",
            "value": 116,
            "unit": "B/op",
            "extra": "2752094 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100kLF - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2752094 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF",
            "value": 78.46,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "15488244 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - ns/op",
            "value": 78.46,
            "unit": "ns/op",
            "extra": "15488244 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "15488244 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "15488244 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF",
            "value": 114.4,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "9766930 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - ns/op",
            "value": 114.4,
            "unit": "ns/op",
            "extra": "9766930 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "9766930 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9766930 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF",
            "value": 223.6,
            "unit": "ns/op\t       1 B/op\t       0 allocs/op",
            "extra": "4673934 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - ns/op",
            "value": 223.6,
            "unit": "ns/op",
            "extra": "4673934 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - B/op",
            "value": 1,
            "unit": "B/op",
            "extra": "4673934 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4673934 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF",
            "value": 447.3,
            "unit": "ns/op\t       3 B/op\t       0 allocs/op",
            "extra": "2482935 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - ns/op",
            "value": 447.3,
            "unit": "ns/op",
            "extra": "2482935 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - B/op",
            "value": 3,
            "unit": "B/op",
            "extra": "2482935 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "2482935 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF",
            "value": 902.6,
            "unit": "ns/op\t       6 B/op\t       0 allocs/op",
            "extra": "1276608 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - ns/op",
            "value": 902.6,
            "unit": "ns/op",
            "extra": "1276608 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - B/op",
            "value": 6,
            "unit": "B/op",
            "extra": "1276608 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20kLF - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1276608 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k",
            "value": 298.2,
            "unit": "ns/op\t     153 B/op\t       3 allocs/op",
            "extra": "4243761 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - ns/op",
            "value": 298.2,
            "unit": "ns/op",
            "extra": "4243761 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - B/op",
            "value": 153,
            "unit": "B/op",
            "extra": "4243761 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax20k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4243761 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k",
            "value": 312.3,
            "unit": "ns/op\t     144 B/op\t       3 allocs/op",
            "extra": "3896613 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - ns/op",
            "value": 312.3,
            "unit": "ns/op",
            "extra": "3896613 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - B/op",
            "value": 144,
            "unit": "B/op",
            "extra": "3896613 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheWriteMax100k - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3896613 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k",
            "value": 81.39,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13369809 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - ns/op",
            "value": 81.39,
            "unit": "ns/op",
            "extra": "13369809 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13369809 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13369809 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k",
            "value": 110.1,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "9853508 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - ns/op",
            "value": 110.1,
            "unit": "ns/op",
            "extra": "9853508 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "9853508 times\n4 procs"
          },
          {
            "name": "BenchmarkCacheRead100k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9853508 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k",
            "value": 687.2,
            "unit": "ns/op\t       4 B/op\t       0 allocs/op",
            "extra": "1728602 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - ns/op",
            "value": 687.2,
            "unit": "ns/op",
            "extra": "1728602 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - B/op",
            "value": 4,
            "unit": "B/op",
            "extra": "1728602 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x5_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1728602 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k",
            "value": 1611,
            "unit": "ns/op\t      11 B/op\t       0 allocs/op",
            "extra": "750945 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - ns/op",
            "value": 1611,
            "unit": "ns/op",
            "extra": "750945 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - B/op",
            "value": 11,
            "unit": "B/op",
            "extra": "750945 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x10_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "750945 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k",
            "value": 3826,
            "unit": "ns/op\t      27 B/op\t       0 allocs/op",
            "extra": "316071 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - ns/op",
            "value": 3826,
            "unit": "ns/op",
            "extra": "316071 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - B/op",
            "value": 27,
            "unit": "B/op",
            "extra": "316071 times\n4 procs"
          },
          {
            "name": "BenchmarkParallel_x20_CacheRead20k - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "316071 times\n4 procs"
          }
        ]
      }
    ]
  }
}