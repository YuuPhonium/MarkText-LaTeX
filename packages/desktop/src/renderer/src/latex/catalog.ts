export interface Command {
  name: string
  hint: string
  template: string
  sample: string
}

const entries: Command[] = []

// Each @ is a zero-width tab stop. It never becomes part of the note.
function add(name: string, hint: string, args = '', sample = '', expansion = '') {
  entries.push({
    name,
    hint,
    template: expansion || '\\' + name + args,
    sample: sample || '\\' + name
  })
}

add('frac', '分数', '{@}{@}', '\\frac{a}{b}')
add('sqrt', '平方根', '{@}', '\\sqrt{x}')
add('sum', '求和', '_{@}^{@}', '\\sum_{i=1}^n')
add('int', '积分', '_{@}^{@}', '\\int_a^b')
add('alpha', '阿尔法')
add('beta', '贝塔')
add('theta', '西塔')
add('infty', '无穷大')
add('partial', '偏导数')
add('nabla', '梯度')
add('lim', '极限', '_{@}', '\\lim_{x\\to 0}')
add('prod', '连乘', '_{@}^{@}', '\\prod_{i=1}^n')
add('dfrac', '展示型分数', '{@}{@}', '\\dfrac{a}{b}')
add('tfrac', '行内分数', '{@}{@}', '\\tfrac{a}{b}')
add('binom', '二项式系数', '{@}{@}', '\\binom{n}{k}')
add('root', 'n 次方根', '', '\\sqrt[n]{x}', '\\sqrt[@]{@}')
add('text', '公式内文字', '{@}', '\\text{abc}')
add('operatorname', '算子名称', '{@}', '\\operatorname{Var}')
add('overset', '上方标注', '{@}{@}', '\\overset{a}{=}')
add('underset', '下方标注', '{@}{@}', '\\underset{a}{=}')
add('overbrace', '上花括号', '{@}^{@}', '\\overbrace{a+b}^n')
add('underbrace', '下花括号', '{@}_{@}', '\\underbrace{a+b}_n')
add('left', '自适应圆括号', '', '\\left(x\\right)', '\\left(@\\right)')
add('right', '闭合圆括号', ')', ')')
add('abs', '绝对值', '', '\\lvert x\\rvert', '\\left|@\\right|')
add('norm', '范数', '', '\\lVert x\\rVert', '\\left\\lVert @\\right\\rVert')
add('ceil', '向上取整', '', '\\lceil x\\rceil', '\\left\\lceil @\\right\\rceil')
add('floor', '向下取整', '', '\\lfloor x\\rfloor', '\\left\\lfloor @\\right\\rfloor')
add('pmod', '模运算', '{@}', '\\pmod n')
add('stackrel', '关系标注', '{@}{@}', '\\stackrel{?}{=}')
add('xrightarrow', '带标注右箭头', '{@}', '\\xrightarrow{f}')
add('xleftarrow', '带标注左箭头', '{@}', '\\xleftarrow{f}')

function group(hint: string, names: string) {
  for (const name of names.split(' ')) add(name, hint)
}

group('希腊字母', 'gamma delta epsilon varepsilon zeta eta vartheta iota kappa varkappa lambda mu nu xi omicron pi varpi rho varrho sigma varsigma tau upsilon phi varphi chi psi omega')
group('大写希腊字母', 'Gamma Delta Theta Lambda Xi Pi Sigma Upsilon Phi Psi Omega')
group('积分', 'iint iiint oint oiint oiiint')
group('数学函数', 'sin cos tan cot sec csc arcsin arccos arctan sinh cosh tanh log ln lg exp arg min max sup inf limsup liminf det dim ker gcd Pr deg hom')
group('微分与常数', 'prime aleph hbar ell imath jmath Re Im top bot')
group('运算符', 'times cdot div pm mp ast star circ bullet diamond oplus ominus otimes odot oslash bigoplus bigotimes coprod bigodot')
group('关系符号', 'le leq ge geq lt gt ne neq equiv approx sim simeq cong propto ll gg prec succ preceq succeq asymp parallel perp mid models vdash dashv')
group('集合', 'in notin ni subset subseteq nsubseteq supset supseteq nsupseteq cap cup bigcap bigcup setminus emptyset varnothing uplus sqcup sqcap')
group('逻辑', 'forall exists nexists neg land lor wedge vee bigwedge bigvee implies impliedby iff therefore because')
group('箭头', 'to mapsto gets rightarrow leftarrow leftrightarrow Rightarrow Leftarrow Leftrightarrow longrightarrow longleftarrow longleftrightarrow Longrightarrow Longleftarrow Longleftrightarrow uparrow downarrow updownarrow nearrow searrow hookrightarrow')
group('括号与分隔符', 'langle rangle lbrace rbrace lvert rvert lVert rVert vert Vert lceil rceil lfloor rfloor')
group('省略号', 'dots cdots ldots vdots ddots')
group('几何符号', 'angle triangle square Box degree triangleq checkmark')
group('间距', 'quad qquad enspace thinspace')
for (const [name, hint, example] of [
  ['mathbb', '黑板粗体', 'R'], ['mathbf', '粗体', 'x'], ['mathrm', '正体', 'd'],
  ['mathcal', '花体', 'L'], ['mathfrak', '哥特体', 'g'], ['mathsf', '无衬线体', 'A'],
  ['mathit', '斜体', 'x'], ['boldsymbol', '粗体符号', '\\theta'], ['bm', '粗体符号', '\\alpha'],
  ['vec', '向量', 'v'], ['hat', '尖帽', 'y'], ['widehat', '宽尖帽', 'AB'],
  ['bar', '均值横线', 'x'], ['overline', '上划线', 'AB'], ['underline', '下划线', 'x'],
  ['overrightarrow', '上方右箭头', 'AB'], ['overleftarrow', '上方左箭头', 'AB'],
  ['dot', '单点', 'x'], ['ddot', '双点', 'x'], ['tilde', '波浪号', 'x'],
  ['widetilde', '宽波浪号', 'AB'], ['boxed', '方框', 'x'], ['cancel', '删除线', 'x'],
  ['breve', '短音符', 'x'], ['check', '倒尖帽', 'x'], ['substack', '多行下标', 'i=1']
]) add(name, hint, '{@}', '\\' + name + '{' + example + '}')

for (const [env, hint] of [
  ['bmatrix', '方括号矩阵'], ['pmatrix', '圆括号矩阵'], ['matrix', '矩阵'],
  ['vmatrix', '行列式'], ['cases', '分段函数'], ['aligned', '对齐等式']
]) {
  const open = '\\begin{' + env + '}'
  const close = '\\end{' + env + '}'
  const inner = env === 'aligned' ? '@&=@\\\\@&=@' : '@ & @ \\\\ @ & @'
  const example = env === 'aligned' ? 'a&=b' : 'a&b\\\\c&d'
  const command = open + inner + close
  add(env, hint, '', open + example + close, command)
  add('begin{' + env + '}', hint, '', open + example + close, command)
}

export const commands: readonly Command[] = entries

export function suggest(prefix: string): Command[] {
  const lower = prefix.toLowerCase()
  const exact: Command[] = []
  const sameCase: Command[] = []
  const others: Command[] = []
  for (const item of commands) {
    if (item.name === prefix) exact.push(item)
    else if (item.name.startsWith(prefix)) sameCase.push(item)
    else if (item.name.toLowerCase().startsWith(lower)) others.push(item)
  }
  return [...exact, ...sameCase, ...others]
}
