/* Shared content types for EPIC Dairy Academy */
export type Pair = [string, string];
export interface Category { id: string; name: string }
export interface Product {
  id: string; cat: string; icon: string; name: string;
  intro: string; what: string; raw: string[]; milkQ: string[];
  steps: Pair[]; flow: string[]; machines: Pair[]; temps: Pair[];
  tests: string[]; pack: string[]; storage: { cond: string; life: string };
  mistakes: string[]; small: string[]; commercial: string[];
}
export interface Machine {
  id: string; cat: string; icon: string; name: string; what: string; does: string; why: string; how: string;
  principle: string; components: string[]; capacity: string; install: string[]; clean: string[]; small: string; large: string;
}
export interface Course { id: string; name: string; icon: string; overview: string; learn: string[]; syllabus: string[]; eligibility: string }
export interface Article { id: string; cat: string; type: string; title: string; body: Pair[] }
export interface LearnArea { icon: string; name: string; d: string; go: string }
