from pathlib import Path
from collections import deque

path = Path('src/pages/ProductDetail.jsx')
text = path.read_text(encoding='utf-8')
stack = deque()
for i, ch in enumerate(text, 1):
    if ch == '{':
        stack.append(('brace', i))
    elif ch == '}':
        if not stack or stack[-1][0] != 'brace':
            print('unmatched } at', i)
            break
        stack.pop()
    elif ch == '(':
        stack.append(('paren', i))
    elif ch == ')':
        if not stack or stack[-1][0] != 'paren':
            print('unmatched ) at', i)
            break
        stack.pop()
else:
    if stack:
        print('unclosed', stack[-1])
    else:
        print('balanced')
