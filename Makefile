.PHONY: bench bench-all

# Run all benchmarks
bench:
	node --expose-gc benchmarks/run_all.js

# Run specific benchmark
bench-%:
	node --expose-gc benchmarks/$*.js
