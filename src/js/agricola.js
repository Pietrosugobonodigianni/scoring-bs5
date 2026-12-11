function scoresheep(count) {
    if (count === 0) {
        return -1;
    }
    else if (count < 4) {
        return 1;
    }
    else if (count < 6) {
        return 2;
    }
    else if (count < 8) {
        return 3;
    }
    else {
        return 4;
    }
}
function scorepig(count) {
    if (count === 0) {
        return -1;
    }
    else if (count < 3) {
        return 1;
    }
    else if (count < 5) {
        return 2;
    }
    else if (count < 7) {
        return 3;
    }
    else {
        return 4;
    }
}
function scorecow(count) {
    if (count === 0) {
        return -1;
    }
    else if (count < 2) {
        return 1;
    }
    else if (count < 4) {
        return 2;
    }
    else if (count < 6) {
        return 3;
    }
    else {
        return 4;
    }
}

export function scoreanimal(animal, count) {
    switch (animal) {
        case 'sheep':
            return scoresheep(count);
        case 'pig':
            return scorepig(count);
        case 'cow':
            return scorecow(count);
        default:
            return 0;
    }
}