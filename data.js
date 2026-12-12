/* Study content. A leading "★ " marks a high-priority item. `code` and **bold** are supported. */
window.DATA = {
  exam: {
    facts: [
      ['Questions', '45 scored, multiple choice'],
      ['Time', '90 minutes'],
      ['Fee', 'USD 200'],
      ['Prerequisites', 'None'],
      ['Valid for', '2 years'],
      ['Guide version', 'May 4, 2026 (updated Aug 6)']
    ],
    note: 'Mostly SQL with some Python. Sections 2 and 3 (ingestion and transformation) carry 43% of the exam. Re-check the exam guide two weeks before your exam date.'
  },

  order: [
    'SQL, Python and Spark first, since coding rounds filter candidates first.',
    'In parallel: Airflow, Kafka and Snowflake at about 1 hour a day.',
    'Then the Databricks Associate certification, once project rounds start. Most of its topics (Auto Loader, Lakeflow Jobs, Unity Catalog, bundles) are new.'
  ],

  tracks: [
    {
      id: 'sql', name: 'SQL', group: 'Interview prep', color: '#2563eb', icon: 'db',
      blurb: 'Window functions are the highest-weight SQL topic for early-career data engineers. Items marked ★ come up most often.',
      sections: [
        { title: 'Fundamentals', items: [
          '★ Order of execution: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.',
          'WHERE vs HAVING; COUNT(*) vs COUNT(col) vs COUNT(DISTINCT); DISTINCT vs GROUP BY.',
          '★ NULL handling: `IS NULL`, `COALESCE`, `NULLIF`, NULLs in joins, `NOT IN` vs `NOT EXISTS`.',
          '`CASE WHEN`, conditional aggregation, pivot and unpivot by hand.',
          'String, date and numeric functions: `DATE_TRUNC`, `DATEDIFF`, `EXTRACT`, `SUBSTRING`, `REGEXP`, `CAST`.'
        ]},
        { title: 'Joins and set operations', items: [
          '★ INNER, LEFT, RIGHT, FULL, CROSS and SELF joins.',
          'Semi-join and anti-join: `EXISTS`, `NOT EXISTS`, `LEFT JOIN ... IS NULL`.',
          '★ Join fan-out and duplicate rows after a join, and how to debug them.',
          'Non-equi (range) joins; UNION vs UNION ALL, INTERSECT, EXCEPT.'
        ]},
        { title: 'Subqueries and CTEs', items: [
          'Correlated vs non-correlated subqueries.',
          '★ Chained CTEs and recursive CTEs for hierarchies and date series.',
          'CTE vs subquery vs temp table vs view vs materialized view.'
        ]},
        { title: 'Window functions (highest weight)', items: [
          '`ROW_NUMBER`, `RANK`, `DENSE_RANK`, `NTILE` and how they differ.',
          '`LAG`, `LEAD`, `FIRST_VALUE`, `LAST_VALUE`.',
          'Running totals and moving averages with frames: `ROWS BETWEEN` vs `RANGE BETWEEN`.',
          '`PARTITION BY` vs `GROUP BY`.',
          'Top-N per group, Nth highest salary, deduplication with `ROW_NUMBER`.'
        ]},
        { title: 'Classic interview patterns', items: [
          '★ Find and remove duplicates.',
          'Latest record per key, the CDC current-state pattern.',
          '★ Gaps and islands, consecutive days or logins.',
          'Sessionization with a 30-minute inactivity rule.',
          'Running totals, cumulative percentages, YoY and MoM growth.',
          'Retention, cohort and funnel analysis.',
          'Median and percentiles with `PERCENTILE_CONT`.',
          'Employees earning more than their manager; department-wise top earners.',
          'Missing dates and missing IDs; rolling 7-day active users; users who did X but not Y.'
        ]},
        { title: 'DML, DDL and transactions', items: [
          '`INSERT`, `UPDATE`, `DELETE`; `TRUNCATE` vs `DELETE` vs `DROP`.',
          '★ `MERGE` / upsert, the basis of incremental loads and CDC applies.',
          'Primary, foreign and unique keys; surrogate vs natural keys.',
          'ACID, isolation levels, dirty and phantom reads, deadlocks.',
          'Views, materialized views, stored procedures, UDFs, triggers.'
        ]},
        { title: 'Query performance and internals', items: [
          '★ Reading `EXPLAIN` and `EXPLAIN ANALYZE` plans.',
          'Indexes: B-tree, clustered vs non-clustered, composite order, covering index, and why an index goes unused.',
          'Join algorithms: nested loop, hash, sort-merge.',
          'Partitioning, pruning, clustering; predicate pushdown and column pruning.',
          '★ Columnar vs row storage, Parquet and ORC, the small-files problem and compaction.'
        ]}
      ]
    },
    {
      id: 'python', name: 'Python', group: 'Interview prep', color: '#ca8a04', icon: 'code',
      blurb: 'What coding rounds for data engineers usually test.',
      sections: [
        { title: 'Language essentials', items: [
          'Data structures: lists, dicts, sets, tuples, heaps, deque.',
          'Comprehensions, generators, decorators, `*args` and `**kwargs`, error handling.'
        ]},
        { title: 'Practice problems', items: [
          'Easy-to-medium problems: two sum, anagrams, frequency count, sliding window, string manipulation, merge intervals, top-K elements.'
        ]},
        { title: 'Data work', items: [
          'File handling: CSV, JSON and Parquet, and reading large files in chunks.',
          'Pandas: `groupby`, `merge`, `pivot`, `apply`, handling nulls and duplicates.',
          'Calling APIs with pagination, retries and rate limiting; be ready to discuss your third-party integrations.'
        ]}
      ]
    },
    {
      id: 'spark', name: 'Spark and big data', group: 'Interview prep', color: '#ea580c', icon: 'bolt',
      blurb: 'Core Spark concepts plus the streaming and Kafka basics interviewers pair with them.',
      sections: [
        { title: 'Spark core', items: [
          '★ Architecture: driver, executors, DAG, stages, tasks.',
          'RDD vs DataFrame vs Dataset; transformations vs actions; lazy evaluation.',
          'Narrow vs wide transformations and shuffle.',
          '`repartition` vs `coalesce`; `cache` vs `persist`.',
          'Broadcast join, skew handling, salting, adaptive query execution (AQE).',
          'Spark SQL window functions and `MERGE` on Iceberg or Delta.'
        ]},
        { title: 'Streaming', items: [
          'Structured Streaming: watermarks, checkpoints, triggers.',
          'Kafka: topics, partitions, consumer groups, offsets, retention, compaction.'
        ]}
      ]
    },
    {
      id: 'model', name: 'Data modeling and pipelines', group: 'Interview prep', color: '#7c3aed', icon: 'layers',
      blurb: 'Interviewers use these to test your project experience, so tie each topic to your Debezium, Kafka and Iceberg work.',
      sections: [
        { title: 'Data modeling and warehousing', items: [
          'OLTP vs OLAP; normalization (1NF to 3NF) vs denormalization.',
          '★ Star vs snowflake schema; fact vs dimension tables; the grain of a fact table.',
          'Fact types: transactional, periodic snapshot, accumulating snapshot.',
          '★ Slowly changing dimensions Type 1, 2 and 3, and writing SCD2 in SQL.',
          'Medallion architecture (bronze, silver, gold); Kimball vs Inmon; data vault basics.',
          'Surrogate keys, degenerate and junk dimensions.'
        ]},
        { title: 'Pipeline concepts', items: [
          'ETL vs ELT; batch vs streaming.',
          '★ Incremental vs full loads, watermarks, idempotency, backfills.',
          '★ CDC: log-based vs query-based, the Debezium and Kafka flow, ordering, deletes, schema evolution, exactly-once vs at-least-once.',
          'Data quality checks, reconciliation, late-arriving data, deduplication strategy.',
          '★ Airflow: DAGs, retries, sensors, scheduling, XComs.',
          '★ Lakehouse and Iceberg: snapshots, time travel, partition and schema evolution, merge-on-read vs copy-on-write, compaction, metadata tables.',
          'File formats and compression.'
        ]}
      ]
    },
    {
      id: 'airflow', name: 'Airflow', group: 'Interview prep', color: '#0d9488', icon: 'flow',
      blurb: 'Medium level: write a production DAG, explain how the scheduler runs it, and debug a failing or stuck run. Airflow 3 is the current major version, so know both the core concepts and what changed.',
      sections: [
        { title: 'Core concepts', items: [
          'DAG, task, operator, sensor, hook, connection, variable, pool, provider packages.',
          'Task lifecycle and states: queued, running, success, failed, up_for_retry, skipped, upstream_failed.',
          'Scheduling: `schedule`, `start_date`, `catchup`, data interval vs logical date, cron vs timetables.',
          'Dependencies: `>>`, trigger rules, branching, `ShortCircuitOperator`, dynamic task mapping (`expand`).',
          'TaskFlow API (`@dag`, `@task`) vs classic operators.',
          'XComs: when to use them, size limits, custom backends; why you should not pass large data between tasks.',
          'Idempotency, retries and backoff, SLAs and callbacks, timeouts.',
          'Backfills and reruns: `catchup` vs a manual backfill; clearing task state.'
        ]},
        { title: 'Architecture and operations', items: [
          'Components: scheduler, DAG processor, executor, workers, triggerer, metadata database, API server.',
          'Executors: Local, Celery, Kubernetes; how each scales.',
          'Deferrable operators and the triggerer, and why they free worker slots.',
          'Parallelism settings: `parallelism`, `max_active_runs`, `max_active_tasks`, pools.',
          'Secrets backends, connections management, logging, monitoring and alerting.',
          'Common failures: DAG not appearing, tasks stuck in queued, zombie tasks, top-level code slowing DAG parsing.'
        ]},
        { title: 'What changed in Airflow 3', items: [
          'DAG versioning: a run finishes on the version it started with, even if you upload a new one meanwhile.',
          'Assets replace Datasets, with asset-based and event-driven scheduling.',
          'A service-oriented architecture with a Task Execution API and Task SDK, plus a new React-based UI.',
          'Improved backfill support.'
        ]}
      ]
    },
    {
      id: 'kafka', name: 'Kafka', group: 'Interview prep', color: '#db2777', icon: 'stream',
      blurb: 'You already used Kafka through Debezium, so the goal is to explain the internals behind what you built and reason about delivery guarantees, ordering and failure.',
      sections: [
        { title: 'Core concepts', items: [
          'Broker, topic, partition, offset, replica, leader and follower, ISR (in-sync replicas).',
          'Producers: keys and partitioning, batching (`linger.ms`, `batch.size`), compression, `acks` (0, 1, all), idempotent producer, retries.',
          'Consumers: consumer groups, partition assignment, rebalancing, offset commits (auto vs manual), `auto.offset.reset`, lag.',
          'Ordering: guaranteed only within a partition; how keys preserve per-entity order.',
          'Delivery semantics: at-most-once, at-least-once, exactly-once (idempotence plus transactions).',
          'Retention: time and size based, log compaction and when to use it (CDC topics, latest-state-per-key).',
          'Schema Registry: Avro, Protobuf and JSON Schema, compatibility modes (backward, forward, full).'
        ]},
        { title: 'Kafka Connect and CDC', items: [
          'Source vs sink connectors, workers, tasks, converters, single message transforms (SMTs).',
          'Debezium: reading the Postgres WAL, replication slots, snapshot vs streaming mode, the before/after event envelope, tombstones for deletes, heartbeats.',
          'Risks to explain: a stuck replication slot growing WAL, schema changes, large initial snapshots, duplicate events on restart.'
        ]},
        { title: 'Operations and design questions', items: [
          'Choosing partition count; what happens when you add partitions later.',
          'Handling consumer lag, poison messages and dead-letter topics.',
          'Replication factor, `min.insync.replicas`, unclean leader election, ZooKeeper vs KRaft.',
          'Kafka vs a message queue; Kafka Streams vs Spark Structured Streaming vs Flink at a high level.',
          'Designing an idempotent sink so replays do not create duplicates.'
        ]}
      ]
    },
    {
      id: 'snowflake', name: 'Snowflake', group: 'Interview prep', color: '#0891b2', icon: 'snow',
      blurb: 'Interviews test SQL first, then how Snowflake stores and computes data. At mid-level, discuss micro-partition pruning, clustering keys, Snowpipe vs batch loading, streams and tasks for CDC, and tune a slow query from the query profile.',
      sections: [
        { title: 'Architecture', items: [
          'Three layers: storage, compute (virtual warehouses) and cloud services; separation of storage and compute.',
          'Micro-partitions, pruning, clustering keys and when clustering is worth the cost.',
          'Warehouses: sizing, auto-suspend and auto-resume, multi-cluster scaling, result cache, local disk cache, spilling to disk.',
          'Table types: permanent, transient, temporary, external; Time Travel, Fail-safe, zero-copy cloning, and their storage cost.'
        ]},
        { title: 'Loading and pipelines', items: [
          '`COPY INTO` (uses your warehouse) vs Snowpipe (serverless, continuous) vs Snowpipe Streaming; stages, file formats, load metadata.',
          'Streams (change tracking on a table) plus tasks (scheduled or triggered SQL) for incremental and CDC pipelines.',
          'Dynamic tables as the declarative alternative to streams and tasks; target lag and refresh modes.',
          'Semi-structured data: `VARIANT`, `FLATTEN`, `LATERAL`, `PARSE_JSON`, path notation.',
          '`MERGE` for upserts and SCD2; loading Kafka data via the Snowflake Kafka connector.'
        ]},
        { title: 'Performance, cost and security', items: [
          'Reading the query profile: pruning ratio, spilling, exploded joins; fixing a slow query.',
          'Credit monitoring, resource monitors, avoiding warehouse over-sizing.',
          'RBAC: roles, grants, role hierarchy; dynamic data masking, row access policies, secure views.',
          'Data sharing and the marketplace at a conceptual level.',
          'Snowpark and stored procedures at a basic level; know where Python fits.'
        ]}
      ],
      footer: 'Snowflake also has a SnowPro Core certification. It is optional, but its syllabus is a good checklist for this track.'
    },
    {
      id: 'behav', name: 'Projects and behavioral', group: 'Interview prep', color: '#65a30d', icon: 'chat',
      blurb: 'Rehearse these out loud. Clear stories about your own pipelines often decide the round.',
      sections: [
        { title: 'Your projects', items: [
          'Walk through your Debezium/Kafka CDC to Iceberg pipeline end to end: why it replaced Fivetran, what broke, and how you monitored it.',
          'Be ready for "How would you handle schema changes, duplicates, late data or a failed backfill?"'
        ]},
        { title: 'Behavioral', items: [
          'Prepare a brief, neutral answer for why you left your last role.',
          'Have 2 or 3 STAR stories ready: a production issue, a performance fix, a disagreement.'
        ]}
      ],
      footer: 'Interviewers usually weight window functions, SCD and incremental loads, Spark basics and how well you explain your own pipelines.'
    },
    {
      id: 'dbx', name: 'Databricks Associate', group: 'Certification', color: '#e11d48', icon: 'cert',
      blurb: 'Spend the most time on ingestion, Lakeflow Jobs, Unity Catalog and bundles, since your Debezium/Kafka/Iceberg experience overlaps least with them.',
      examBlock: true,
      sections: [
        { title: 'Data Ingestion and Loading', weight: 21, level: 'Gap', note: 'Auto Loader, COPY INTO, Lakeflow Connect', items: [
          '`COPY INTO` vs Auto Loader, and when to use each.',
          'Auto Loader (`cloudFiles`): schema inference, schema evolution modes, rescued data column, checkpoints, directory listing vs file notification mode.',
          'Lakeflow Connect managed and standard connectors; choosing among Auto Loader, Lakeflow Connect, partner connectors and JDBC/REST.',
          'Ingesting nested JSON and other semi-structured data into Delta tables.'
        ]},
        { title: 'Data Transformation and Modeling', weight: 22, level: 'Strong', note: 'Spark, SQL, dedup, joins', items: [
          'Bronze to silver cleaning: nulls, data types, deduplication.',
          'Joins (inner, left, broadcast, multi-key, cross), union vs union all, `explode`, column and row manipulation.',
          'Aggregations including `approx_count_distinct`; shuffle partitions and broadcast thresholds.',
          'Gold-layer objects: views, materialized views and streaming tables, and when to use each.',
          'Data quality rules and Spark Declarative Pipelines (formerly Delta Live Tables) expectations.'
        ]},
        { title: 'Working with Lakeflow Jobs', weight: 16, level: 'Partial', note: 'Airflow concepts transfer', items: [
          'Task types: notebook, SQL, dashboard, pipeline; DAG dependencies.',
          'Control flow: retries, conditional tasks, branching, for-each loops.',
          'Triggers: scheduled, file arrival, table update; when a data-driven trigger beats a time-based one.'
        ]},
        { title: 'Governance and Security', weight: 15, level: 'Gap', note: 'Unity Catalog is likely new', items: [
          'Unity Catalog three-level namespace: `catalog.schema.table`.',
          'Managed vs external tables: create, modify, drop, convert.',
          '`GRANT`, `REVOKE` and `DENY` at each level of the hierarchy.',
          'Row filters, column masks and ABAC policies.'
        ]},
        { title: 'Implementing CI/CD', weight: 10, level: 'Gap', note: 'Bundles and Databricks CLI', items: [
          'Git folders: branch, commit, push, pull request.',
          'Declarative Automation Bundles (formerly Databricks Asset Bundles): `databricks.yml`, variables, dev/test/prod overrides.',
          'Databricks CLI: `bundle validate`, `bundle deploy`.'
        ]},
        { title: 'Troubleshooting, Monitoring, Optimization', weight: 10, level: 'Partial', note: 'Spark UI, skew, shuffle', items: [
          'Spark UI: skew, shuffle, disk spill.',
          'Liquid Clustering and predictive optimization.',
          'Cluster startup failures, library conflicts, out-of-memory errors; run history and failure monitoring.'
        ]},
        { title: 'Databricks Intelligence Platform', weight: 6, level: 'Quick read', note: 'Architecture, compute', items: [
          'Lakehouse and Delta Lake architecture.',
          'Compute options (all-purpose, job clusters, serverless, SQL warehouses) and their cost trade-offs.'
        ]},
        { title: 'Delta Lake (runs through every section)', note: 'Your Iceberg background carries over', items: [
          'Transaction log, ACID guarantees, time travel, `RESTORE`, `DESCRIBE HISTORY`.',
          '`MERGE INTO`, `OPTIMIZE`, `VACUUM`, Z-order vs liquid clustering.',
          'Schema enforcement vs schema evolution.',
          'Change Data Feed and deletion vectors.'
        ]}
      ]
    },
    {
      id: 'plan', name: 'Study plan', group: 'Plan', color: '#4f46e5', icon: 'cal', kind: 'plan',
      blurb: 'Four short plans. Tick steps off as you finish them.',
      sections: [
        { title: 'Databricks certification: 3 to 4 weeks at 1 to 2 hours a day', items: [
          'Practice every topic hands-on in Databricks Free Edition. Most of your time should go on running code, because the exam tests exact syntax.',
          'Take the Databricks Academy self-paced courses: Data Ingestion with Lakeflow Connect, Deploy Workloads with Lakeflow Jobs, DevOps Essentials for Data Engineering, Build Data Pipelines with Apache Spark Declarative Pipelines, Getting Started with Governance.',
          'Read the official Databricks documentation for anything the courses leave out; it is the most current source.',
          'Avoid question dumps and tutorials from before May 2026. They use older names (Delta Live Tables, Workflows, Asset Bundles) and miss newer topics such as ABAC and Lakeflow Connect.',
          'Re-read the exam guide two weeks before your exam date.'
        ]},
        { title: 'Interview revision order', items: [
          '**Week 1:** window functions, joins and CTEs, plus 40 to 50 problems from the LeetCode SQL 50 list or DataLemur.',
          '**Week 2:** patterns such as gaps and islands, sessionization, SCD2 and `MERGE`; then performance and `EXPLAIN`.',
          '**Week 3:** data modeling, Spark, Airflow and Python coding problems.',
          '**Ongoing:** rehearse your CDC project explanation out loud.'
        ]},
        { title: 'Airflow, Kafka and Snowflake: about 4 weeks at 1 hour a day', note: 'Run alongside SQL, Python and Spark revision. Each week is hands-on first, then 10 to 15 interview questions said aloud.', items: [
          '**Week 1, Airflow:** run Airflow 3 locally with Docker. Build a DAG with the TaskFlow API, a sensor, branching, retries and dynamic task mapping, then an asset-triggered DAG. Break it on purpose (a stuck queued task, a slow top-level import) and fix it.',
          '**Week 2, Kafka:** run a local single-node cluster in KRaft mode. Write a Python producer and consumer, add a second consumer to a group and watch the rebalance, test a compacted topic, then replay your Debezium Postgres setup and read the before/after envelope.',
          '**Week 3, Snowflake:** open a free trial account. Load CSV and JSON with `COPY INTO`, query `VARIANT` with `FLATTEN`, build a stream and task for incremental loads, build a dynamic table, try Time Travel and a clone, add a masking policy, and read a query profile.',
          '**Week 4, mini project:** Postgres, Debezium and Kafka into Snowflake, orchestrated and monitored by an Airflow DAG, with a README describing failure handling and idempotency. It doubles as a resume and interview story.'
        ]},
        { title: 'Order across all your preparation', items: [
          'First: SQL, Python and Spark, since coding rounds filter candidates first.',
          'In parallel: the Airflow, Kafka and Snowflake plan above, at 1 hour a day.',
          'Then: the Databricks Associate certification, after your project rounds start.'
        ]}
      ]
    }
  ],

  sources: [
    ['Databricks Certified Data Engineer Associate Exam Guide, August 2026', 'https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf'],
    ['Apache Airflow 3 is Generally Available (Apache Airflow blog)', 'https://airflow.apache.org/blog/airflow-three-point-oh-is-here/'],
    ['Snowflake Interview Questions for Data Engineers, 2026 (DataDriven)', 'https://datadriven.io/tools/snowflake-interview-questions'],
    ['30 Snowflake Interview Questions for Data Engineers (DataExpert.io)', 'https://www.dataexpert.io/blog/snowflake-interview-questions-data-engineers']
  ]
};
