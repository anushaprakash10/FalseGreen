# Recovery on c162a30b7bbef2cc866af3e14f86e883116b947f

Separate 15-case rehearsal on 21 December 2026 UTC. The following excerpt ends at the interrupted case’s completion. It is separate from the uninterrupted overnight run. Times in the monitor are observation times.

~~~
05:54:11.333   $ node night.mjs rehearsal    pid 24189
runs/rehearsal-1797832452513 15 experiments

05:54:13.806   open  OK
05:54:13.837   started  delivery  baseline
05:54:14.039   done  delivery  baseline
05:54:14.071   finished  delivery
05:54:14.124   started  promotion  baseline
05:54:14.158   done  promotion  baseline
05:54:14.207   started  promotion  inspect
05:54:21.050   done  promotion  inspect
05:54:21.095   started  promotion  repair
05:54:21.190   Tirion CLI active    pid 24225
05:54:21.223   $ kill -9 24189
05:54:21.300   process 24189 exited   SIGKILL
05:54:22.445   $ node night.mjs resume    pid 24260
runs/rehearsal-1797832452513 15 experiments

05:54:25.157   resume  OK
05:54:25.194   started  promotion  repair
05:54:25.283   Tirion CLI active    pid 24286
05:55:16.189   done  promotion  repair
05:55:16.222   started  promotion  verify
05:55:16.423   proof  promotion  Rejected by original — human review required
05:55:16.456   done  promotion  verify
05:55:16.507   started  promotion  review
05:55:16.538   done  promotion  review
05:55:16.589   finished  promotion
~~~

## Promotion checkpoints

~~~
{"timestamp":"2026-12-21T05:54:13.822Z","event":"started","id":"baseline"}
{"timestamp":"2026-12-21T05:54:13.925Z","event":"done","id":"baseline"}
{"timestamp":"2026-12-21T05:54:13.944Z","event":"started","id":"inspect"}
{"timestamp":"2026-12-21T05:54:20.933Z","event":"done","id":"inspect"}
{"timestamp":"2026-12-21T05:54:20.939Z","event":"started","id":"repair"}
{"timestamp":"2026-12-21T05:54:25.118Z","event":"reuse","id":"baseline"}
{"timestamp":"2026-12-21T05:54:25.133Z","event":"started","id":"repair"}
{"timestamp":"2026-12-21T05:55:16.012Z","event":"done","id":"repair"}
{"timestamp":"2026-12-21T05:55:16.019Z","event":"started","id":"verify"}
{"timestamp":"2026-12-21T05:55:16.019Z","event":"started","id":"draft-1"}
{"timestamp":"2026-12-21T05:55:16.023Z","event":"done","id":"draft-1"}
{"timestamp":"2026-12-21T05:55:16.023Z","event":"started","id":"proof-1"}
{"timestamp":"2026-12-21T05:55:16.243Z","event":"done","id":"proof-1"}
{"timestamp":"2026-12-21T05:55:16.247Z","event":"done","id":"verify"}
{"timestamp":"2026-12-21T05:55:16.253Z","event":"started","id":"review"}
{"timestamp":"2026-12-21T05:55:16.257Z","event":"done","id":"review"}
~~~

The baseline was reused. Omega skipped the completed Inspector and restarted repair. The old request may have continued until its subprocess exited. Verification rejected the new assertion on the original.

~~~
{
  "id": "promotion",
  "rule": "discount(subtotal) returns 10 percent rounded down at or above 10000 cents and zero below.",
  "from": "subtotal >= 10000",
  "to": "subtotal > 10000",
  "file": "sample/checkout.mjs",
  "findings": [],
  "verified": false,
  "assertion": "assert.equal(discount(10000), 10000);",
  "codes": [
    0,
    0,
    1,
    1
  ],
  "reason": "Rejected by original — human review required",
  "proposal": "{\"args\":[10000],\"value\":10000}",
  "attempts": 1,
  "escalated": true,
  "review": "Rejected by original — human review required"
}
~~~
