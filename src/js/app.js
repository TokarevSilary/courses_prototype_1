
export function orderByProps(obj, order) {
    let ourArray = [];
    for (const key in obj) {
        ourArray.push({key: key, value: obj[key]});
    }
    return ourArray.sort((a,b) => {
        if(order.indexOf(a.key) !== -1 && order.indexOf(b.key) !== -1) {
            return order.indexOf(a.key) - order.indexOf(b.key);
        }else if(order.indexOf(a.key) === -1 && order.indexOf(b.key) !== -1) {
            return 1;
        }else if(order.indexOf(a.key) !== -1 && order.indexOf(b.key) === -1) {
            return -1;
        }else return a.key.localeCompare(b.key);
    })


}
