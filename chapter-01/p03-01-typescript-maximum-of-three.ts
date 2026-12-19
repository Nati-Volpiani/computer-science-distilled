const A: number = 15;
const B: number = 10;
const C: number = 5;

function maximum(A: number, B: number, C: number): number {
    if (A >= B && A >= C) {
        return A;
    } else if (B >= A && B >= C) {
        return B;
    } else {
        return C;
      }
};

console.log(maximum(A, B, C));