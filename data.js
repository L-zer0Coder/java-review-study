window.QUESTIONS = [
  {
    "id": "review-1",
    "source": "100道复习题",
    "number": "1",
    "kind": "选择题",
    "question": "01. [单选] Java 程序能够跨平台运行，主要依靠（ ）。\n A. 同一份本地机器码能直接在所有操作系统执行\n B. 各平台的 JVM 执行统一的字节码并适配平台差异\n C. Java 源文件不经过任何编译就由操作系统执行\n D. 所有操作系统的底层指令完全相同",
    "answer": "B",
    "explanation": "01. B\nJava 源码通常先编译为字节码，再由目标平台上兼容的 JVM\n执行。不同平台的 JVM 实现适配本地系统，因此通常无需为各\n操作系统重写同一份 Java 程序；JVM 本身仍有平台差异。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "01. [单选] Java 程序能够跨平台运行，主要依靠（ ）。",
    "options": [
      {
        "value": "A",
        "text": "同一份本地机器码能直接在所有操作系统执行"
      },
      {
        "value": "B",
        "text": "各平台的 JVM 执行统一的字节码并适配平台差异"
      },
      {
        "value": "C",
        "text": "Java 源文件不经过任何编译就由操作系统执行"
      },
      {
        "value": "D",
        "text": "所有操作系统的底层指令完全相同"
      }
    ],
    "reference": "资料/review-01-50.html#q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：01. B"
  },
  {
    "id": "review-2",
    "source": "100道复习题",
    "number": "2",
    "kind": "选择题",
    "question": "02. [单选] 要在本机编写、编译和运行 Java 程序，下列说\n法正确的是（ ）。\n A. 只安装 JVM，就一定包含 javac 编译器\n B. 只安装 JRE，就一定包含完整开发工具\n C. 需要把 JDK、JRE、JVM 分别独立安装一次\n D. 安装合适版本的 JDK，通常已具备编译和运行所需的工具",
    "answer": "D",
    "explanation": "02. D\nJDK 是开发工具包，包含 javac 等开发工具及运行 Java 程序所\n需的组件。传统概念关系可概括为 JDK 包含 JRE 的运行能力，\nJRE 包含 JVM；现代发行版的目录布局和是否单独提供 JRE 可\n以不同，不需要重复安装三套。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "02. [单选] 要在本机编写、编译和运行 Java 程序，下列说\n法正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "只安装 JVM，就一定包含 javac 编译器"
      },
      {
        "value": "B",
        "text": "只安装 JRE，就一定包含完整开发工具"
      },
      {
        "value": "C",
        "text": "需要把 JDK、JRE、JVM 分别独立安装一次"
      },
      {
        "value": "D",
        "text": "安装合适版本的 JDK，通常已具备编译和运行所需的工具"
      }
    ],
    "reference": "资料/review-01-50.html#q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：02. D"
  },
  {
    "id": "review-3",
    "source": "100道复习题",
    "number": "3",
    "kind": "选择题",
    "question": "03. [单选] 已有文件 HelloWorld.java，其中声明 public\nclass HelloWorld，且包含标准 main 方法。在当前目录\n用传统命令行方式编译、运行，正确的顺序是（ ）。\n A. javac HelloWorld.java，然后 java HelloWorld\n B. java HelloWorld.java，然后 javac HelloWorld.class\n C. javac HelloWorld，然后 java HelloWorld.class\n D. java HelloWorld.class，然后 javac HelloWorld.java",
    "answer": "A",
    "explanation": "03. A\njavac HelloWorld.java 将源码编译为 HelloWorld.class 字节\n码；java HelloWorld 按类名启动程序，不写 .class 后缀。现\n代 Java 还支持 java HelloWorld.java 源文件启动模式，但它\n不是本题要求的传统两步流程。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "03. [单选] 已有文件 HelloWorld.java，其中声明 public\nclass HelloWorld，且包含标准 main 方法。在当前目录\n用传统命令行方式编译、运行，正确的顺序是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "javac HelloWorld.java，然后 java HelloWorld"
      },
      {
        "value": "B",
        "text": "java HelloWorld.java，然后 javac HelloWorld.class"
      },
      {
        "value": "C",
        "text": "javac HelloWorld，然后 java HelloWorld.class"
      },
      {
        "value": "D",
        "text": "java HelloWorld.class，然后 javac HelloWorld.java"
      }
    ],
    "reference": "资料/review-01-50.html#q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：03. A"
  },
  {
    "id": "review-4",
    "source": "100道复习题",
    "number": "4",
    "kind": "选择题",
    "question": "04. [单选] 关于本课程使用的 Java 21 LTS，下列说法正确\n的是（ ）。\n A. LTS 表示只能用于短期测试\n B. Java 21 是一种独立于 JDK 的操作系统\n C. LTS 表示长期支持，21 表示 Java 的版本号\n D. LTS 表示无需 JVM 即可运行字节码",
    "answer": "C",
    "explanation": "04. C\nLTS 是 Long-Term Support，即长期支持。Java 21 是课程指\n定版本；LTS 不意味着没有 JVM，也不表示永久支持，具体支\n持期限由发行商及其政策决定。\n\n第 2 章 数据类型、运算符与控制流",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "04. [单选] 关于本课程使用的 Java 21 LTS，下列说法正确\n的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "LTS 表示只能用于短期测试"
      },
      {
        "value": "B",
        "text": "Java 21 是一种独立于 JDK 的操作系统"
      },
      {
        "value": "C",
        "text": "LTS 表示长期支持，21 表示 Java 的版本号"
      },
      {
        "value": "D",
        "text": "LTS 表示无需 JVM 即可运行字节码"
      }
    ],
    "reference": "资料/review-01-50.html#q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：04. C"
  },
  {
    "id": "review-5",
    "source": "100道复习题",
    "number": "5",
    "kind": "选择题",
    "question": "05. [单选] 关于 Java 基本类型宽度，正确的是？\n A. int 16 位，long 32 位\n B. int 32 位，long 64 位\n C. 随平台变化\n D. 与 C++ 的 long 完全一样",
    "answer": "B",
    "explanation": "05. B\nJava 的 int 固定为 32 位，long 固定为 64 位，与平台无关。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "05. [单选] 关于 Java 基本类型宽度，正确的是？",
    "options": [
      {
        "value": "A",
        "text": "int 16 位，long 32 位"
      },
      {
        "value": "B",
        "text": "int 32 位，long 64 位"
      },
      {
        "value": "C",
        "text": "随平台变化"
      },
      {
        "value": "D",
        "text": "与 C++ 的 long 完全一样"
      }
    ],
    "reference": "资料/review-01-50.html#q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：05. B"
  },
  {
    "id": "review-6",
    "source": "100道复习题",
    "number": "6",
    "kind": "选择题",
    "question": "06. [单选] 以下代码输出是？\n\n int max = Integer.MAX_VALUE;\n System.out.println(max + 1);\n A. 2147483648\n B. 编译错误\n C. 未定义行为\n D. -2147483648",
    "answer": "D",
    "explanation": "06. D\nint 溢出按 32 位补码回绕，最大值加 1 得 -2147483648，不\n自动抛异常。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "06. [单选] 以下代码输出是？\n\n int max = Integer.MAX_VALUE;\n System.out.println(max + 1);",
    "options": [
      {
        "value": "A",
        "text": "2147483648"
      },
      {
        "value": "B",
        "text": "编译错误"
      },
      {
        "value": "C",
        "text": "未定义行为"
      },
      {
        "value": "D",
        "text": "-2147483648"
      }
    ],
    "reference": "资料/review-01-50.html#q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：06. D"
  },
  {
    "id": "review-7",
    "source": "100道复习题",
    "number": "7",
    "kind": "选择题",
    "question": "07. [单选] 关于 Java 的 char，正确的是？\n A. 8 位 ASCII，与 C++ char 相同\n B. 16 位 Unicode 码元，可参与算术运算\n C. 不能转换成 int\n D. 只能存英文字母",
    "answer": "B",
    "explanation": "07. B\nchar 是 16 位 UTF-16 码元；参与算术时可提升为 int，不仅能\n保存英文字母。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "07. [单选] 关于 Java 的 char，正确的是？",
    "options": [
      {
        "value": "A",
        "text": "8 位 ASCII，与 C++ char 相同"
      },
      {
        "value": "B",
        "text": "16 位 Unicode 码元，可参与算术运算"
      },
      {
        "value": "C",
        "text": "不能转换成 int"
      },
      {
        "value": "D",
        "text": "只能存英文字母"
      }
    ],
    "reference": "资料/review-01-50.html#q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：07. B"
  },
  {
    "id": "review-8",
    "source": "100道复习题",
    "number": "8",
    "kind": "选择题",
    "question": "08. [单选] 在 Java 中，下列哪段代码可以编译通过？\n A. if (1) { ... }\n B. boolean b = 1;\n C. if (n != 0) { ... }\n D. int b = true;",
    "answer": "C",
    "explanation": "08. C\n条件表达式必须为 boolean；假定 n 已声明并初始化为数值类\n型。Java 不把整数与布尔值互换。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "08. [单选] 在 Java 中，下列哪段代码可以编译通过？",
    "options": [
      {
        "value": "A",
        "text": "if (1) { ... }"
      },
      {
        "value": "B",
        "text": "boolean b = 1;"
      },
      {
        "value": "C",
        "text": "if (n != 0) { ... }"
      },
      {
        "value": "D",
        "text": "int b = true;"
      }
    ],
    "reference": "资料/review-01-50.html#q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：08. C"
  },
  {
    "id": "review-9",
    "source": "100道复习题",
    "number": "9",
    "kind": "选择题",
    "question": "09. [单选] Java 中 Object o = new Object(); 的存储方\n式，正确的是？\n A. o 中直接存放对象本身\n B. 对象在栈，o 在堆\n C. o 在栈中存堆地址，对象在堆\n D. 与 C++ 栈对象完全一样",
    "answer": "",
    "explanation": "09. C（教学模型）\n对局部变量 o，通常描述为栈帧保存引用、堆保存对象；引用\n不是 Java 可直接操作的裸地址。字段引用的位置及 JVM 优化\n不由此选项概括。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "09. [单选] Java 中 Object o = new Object(); 的存储方\n式，正确的是？",
    "options": [
      {
        "value": "A",
        "text": "o 中直接存放对象本身"
      },
      {
        "value": "B",
        "text": "对象在栈，o 在堆"
      },
      {
        "value": "C",
        "text": "o 在栈中存堆地址，对象在堆"
      },
      {
        "value": "D",
        "text": "与 C++ 栈对象完全一样"
      }
    ],
    "reference": "资料/review-01-50.html#q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：09. C（教学模型）",
    "dispute": "文件答案为 C，原解析也将其限定为教学模型。Java 规范不保证局部引用一定在栈、对象一定在堆，引用也不等同可操作的裸地址，因此不自动判分。"
  },
  {
    "id": "review-10",
    "source": "100道复习题",
    "number": "10",
    "kind": "选择题",
    "question": "10. [单选] 下面关于 var 的说法，哪一个正确？\n A. var 可以用于类的字段\n B. var x; 是合法的\n C. var 表示动态类型\n D. var x = 10; 中 x 的类型是 int",
    "answer": "D",
    "explanation": "10. D\nJava 10 起，var 可推断已初始化的局部变量类型；不是动态类\n型，不能用于普通字段，也不能省略初始化。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "10. [单选] 下面关于 var 的说法，哪一个正确？",
    "options": [
      {
        "value": "A",
        "text": "var 可以用于类的字段"
      },
      {
        "value": "B",
        "text": "var x; 是合法的"
      },
      {
        "value": "C",
        "text": "var 表示动态类型"
      },
      {
        "value": "D",
        "text": "var x = 10; 中 x 的类型是 int"
      }
    ],
    "reference": "资料/review-01-50.html#q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：10. D"
  },
  {
    "id": "review-11",
    "source": "100道复习题",
    "number": "11",
    "kind": "选择题",
    "question": "11. [单选] 以下程序的运行结果是？\n\n public class Demo {\n     public static void main(String[] args) {\n         int i = 0;\n         while (i < 3);\n             System.out.println(i++);\n     }\n }\n A. 输出 0 1 2\n B. 输出 0 1 2 后正常结束\n C. 编译错误：while 后不能有分号\n D. 程序陷入无限循环，不输出任何内容",
    "answer": "D",
    "explanation": "11. D\nwhile 后的分号构成空循环体，i 一直为 0，循环不会结束，因\n此后面的输出不会执行。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "11. [单选] 以下程序的运行结果是？\n\n public class Demo {\n     public static void main(String[] args) {\n         int i = 0;\n         while (i < 3);\n             System.out.println(i++);\n     }\n }",
    "options": [
      {
        "value": "A",
        "text": "输出 0 1 2"
      },
      {
        "value": "B",
        "text": "输出 0 1 2 后正常结束"
      },
      {
        "value": "C",
        "text": "编译错误：while 后不能有分号"
      },
      {
        "value": "D",
        "text": "程序陷入无限循环，不输出任何内容"
      }
    ],
    "reference": "资料/review-01-50.html#q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：11. D"
  },
  {
    "id": "review-12",
    "source": "100道复习题",
    "number": "12",
    "kind": "选择题",
    "question": "12. [单选] 以下代码的输出是什么？\n\n int i = 1;\n System.out.println(i++ + ++i);\n System.out.println(i);\n A. 第一行 3，第二行 3\n B. 第一行 4，第二行 3\n C. 第一行 4，第二行 4\n D. 第一行 3，第二行 2",
    "answer": "B",
    "explanation": "12. B\n从左向右求值：i++ 取旧值 1 后使 i=2，++i 使 i=3 并取 3，\n因此和为 4，最终 i=3。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "12. [单选] 以下代码的输出是什么？\n\n int i = 1;\n System.out.println(i++ + ++i);\n System.out.println(i);",
    "options": [
      {
        "value": "A",
        "text": "第一行 3，第二行 3"
      },
      {
        "value": "B",
        "text": "第一行 4，第二行 3"
      },
      {
        "value": "C",
        "text": "第一行 4，第二行 4"
      },
      {
        "value": "D",
        "text": "第一行 3，第二行 2"
      }
    ],
    "reference": "资料/review-01-50.html#q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：12. B"
  },
  {
    "id": "review-13",
    "source": "100道复习题",
    "number": "13",
    "kind": "选择题",
    "question": "13. [单选] 以下代码的输出是什么？\n\n int i = 5;\n i = i++;\n System.out.println(i);\n A. 5\n B. 6\n C. 7\n D. 编译失败",
    "answer": "A",
    "explanation": "13. A\ni++ 的表达式值为旧值 5；自增后，赋值操作又把 5 写回 i。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "13. [单选] 以下代码的输出是什么？\n\n int i = 5;\n i = i++;\n System.out.println(i);",
    "options": [
      {
        "value": "A",
        "text": "5"
      },
      {
        "value": "B",
        "text": "6"
      },
      {
        "value": "C",
        "text": "7"
      },
      {
        "value": "D",
        "text": "编译失败"
      }
    ],
    "reference": "资料/review-01-50.html#q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：13. A"
  },
  {
    "id": "review-14",
    "source": "100道复习题",
    "number": "14",
    "kind": "选择题",
    "question": "14. [单选] 以下代码的输出是什么？\n\n System.out.println('A' + 1);\n System.out.println('A' + 'B');\n System.out.println(\"\" + 'A' + 'B');\n A. 依次为 A1、AB、AB\n B. 依次为 66、AB、131\n C. 依次为 66、131、AB\n D. 依次为 A1、131、AB",
    "answer": "C",
    "explanation": "14. C\n字符算术提升为 int，'A'=65、'B'=66；遇到字符串后转为拼\n接，因此依次为 66、131、AB。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "14. [单选] 以下代码的输出是什么？\n\n System.out.println('A' + 1);\n System.out.println('A' + 'B');\n System.out.println(\"\" + 'A' + 'B');",
    "options": [
      {
        "value": "A",
        "text": "依次为 A1、AB、AB"
      },
      {
        "value": "B",
        "text": "依次为 66、AB、131"
      },
      {
        "value": "C",
        "text": "依次为 66、131、AB"
      },
      {
        "value": "D",
        "text": "依次为 A1、131、AB"
      }
    ],
    "reference": "资料/review-01-50.html#q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：14. C"
  },
  {
    "id": "review-15",
    "source": "100道复习题",
    "number": "15",
    "kind": "选择题",
    "question": "15. [单选] 以下代码的输出是什么？\n\n double a = 5 / 2;\n double b = 5 / 2.0;\n System.out.println(a);\n System.out.println(b);\n A. 依次为 2.5、2.5\n B. 依次为 2.0、2.0\n C. 编译失败\n D. 依次为 2.0、2.5",
    "answer": "D",
    "explanation": "15. D\n5/2 先执行整数除法得到 2，再转为 double；5/2.0 执行浮点\n除法，得到 2.5。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "15. [单选] 以下代码的输出是什么？\n\n double a = 5 / 2;\n double b = 5 / 2.0;\n System.out.println(a);\n System.out.println(b);",
    "options": [
      {
        "value": "A",
        "text": "依次为 2.5、2.5"
      },
      {
        "value": "B",
        "text": "依次为 2.0、2.0"
      },
      {
        "value": "C",
        "text": "编译失败"
      },
      {
        "value": "D",
        "text": "依次为 2.0、2.5"
      }
    ],
    "reference": "资料/review-01-50.html#q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：15. D"
  },
  {
    "id": "review-16",
    "source": "100道复习题",
    "number": "16",
    "kind": "选择题",
    "question": "16. [单选] 分别编译以下两段代码，结果是什么？\n\n  // 第一段\n short s = 1;\n s = s + 1;\n\n  // 第二段\n short s = 1;\n s += 1;\n System.out.println(s);\n A. 两段都能编译，第二段输出 2\n B. 第一段编译失败，第二段输出 2\n C. 第一段能编译，第二段编译失败\n D. 两段都编译失败",
    "answer": "B",
    "explanation": "16. B\ns+1 经数值提升得到 int，不能直接赋给 short；s+=1 隐含所\n需的窄化转换，输出 2。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "16. [单选] 分别编译以下两段代码，结果是什么？\n\n  // 第一段\n short s = 1;\n s = s + 1;\n\n  // 第二段\n short s = 1;\n s += 1;\n System.out.println(s);",
    "options": [
      {
        "value": "A",
        "text": "两段都能编译，第二段输出 2"
      },
      {
        "value": "B",
        "text": "第一段编译失败，第二段输出 2"
      },
      {
        "value": "C",
        "text": "第一段能编译，第二段编译失败"
      },
      {
        "value": "D",
        "text": "两段都编译失败"
      }
    ],
    "reference": "资料/review-01-50.html#q16",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：16. B"
  },
  {
    "id": "review-17",
    "source": "100道复习题",
    "number": "17",
    "kind": "选择题",
    "question": "17. [单选] 以下代码的运行结果是什么？\n\n int n = Integer.MAX_VALUE;\n System.out.println(n + 1);\n A. 输出 2147483648\n B. 抛出 ArithmeticException\n C. 输出 -2147483648\n D. 输出 2147483647",
    "answer": "C",
    "explanation": "17. C\nint 最大值加 1 溢出回绕为最小值 -2147483648，不自动抛异\n常。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "17. [单选] 以下代码的运行结果是什么？\n\n int n = Integer.MAX_VALUE;\n System.out.println(n + 1);",
    "options": [
      {
        "value": "A",
        "text": "输出 2147483648"
      },
      {
        "value": "B",
        "text": "抛出 ArithmeticException"
      },
      {
        "value": "C",
        "text": "输出 -2147483648"
      },
      {
        "value": "D",
        "text": "输出 2147483647"
      }
    ],
    "reference": "资料/review-01-50.html#q17",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：17. C"
  },
  {
    "id": "review-18",
    "source": "100道复习题",
    "number": "18",
    "kind": "选择题",
    "question": "18. [单选] 以下代码的输出是什么？\n\n System.out.println(0.1 + 0.2);\n System.out.println(0.1 + 0.2 == 0.3);\n A. 依次为 0.30000000000000004、false\n B. 依次为 0.3、true\n C. 依次为 0.30000000000000004、true\n D. 依次为 0.3、false",
    "answer": "A",
    "explanation": "18. A\n这些十进制小数不能被二进制 double 精确表示；该加法打印\n0.30000000000000004，与 0.3 比较为 false。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "18. [单选] 以下代码的输出是什么？\n\n System.out.println(0.1 + 0.2);\n System.out.println(0.1 + 0.2 == 0.3);",
    "options": [
      {
        "value": "A",
        "text": "依次为 0.30000000000000004、false"
      },
      {
        "value": "B",
        "text": "依次为 0.3、true"
      },
      {
        "value": "C",
        "text": "依次为 0.30000000000000004、true"
      },
      {
        "value": "D",
        "text": "依次为 0.3、false"
      }
    ],
    "reference": "资料/review-01-50.html#q18",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：18. A"
  },
  {
    "id": "review-19",
    "source": "100道复习题",
    "number": "19",
    "kind": "选择题",
    "question": "19. [单选] 以下代码的输出是什么？\n\n int x = 0;\n boolean a = false && (++x > 0);\n boolean b = false & (++x > 0);\n System.out.println(x);\n A. 1\n B. 0\n C. 2\n D. 编译失败",
    "answer": "A",
    "explanation": "19. A\n&& 是短路与：左侧为 false 时，整个表达式已确定为 false，\n右侧 (++x > 0) 不执行，所以 x 仍为 0。布尔 & 不短路，即使\n左侧为 false，也会计算右侧；++x 使 x 从 0 变为 1。两个布\n尔结果都为 false，但最终输出的 x 为 1。\n\n第 3 章 方法、数组与集合补充",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "19. [单选] 以下代码的输出是什么？\n\n int x = 0;\n boolean a = false && (++x > 0);\n boolean b = false & (++x > 0);\n System.out.println(x);",
    "options": [
      {
        "value": "A",
        "text": "1"
      },
      {
        "value": "B",
        "text": "0"
      },
      {
        "value": "C",
        "text": "2"
      },
      {
        "value": "D",
        "text": "编译失败"
      }
    ],
    "reference": "资料/review-01-50.html#q19",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：19. A"
  },
  {
    "id": "review-20",
    "source": "100道复习题",
    "number": "20",
    "kind": "选择题",
    "question": "20. [单选] 方法签名由什么组成？\n A. 方法名 + 返回类型\n B. 方法名 + 参数列表\n C. 访问修饰符 + 返回类型\n D. 返回类型 + 参数列表",
    "answer": "B",
    "explanation": "20. B\n入门语境下，方法签名由方法名和形参类型列表组成；返回类\n型、形参名和访问权限不用于区分重载。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "20. [单选] 方法签名由什么组成？",
    "options": [
      {
        "value": "A",
        "text": "方法名 + 返回类型"
      },
      {
        "value": "B",
        "text": "方法名 + 参数列表"
      },
      {
        "value": "C",
        "text": "访问修饰符 + 返回类型"
      },
      {
        "value": "D",
        "text": "返回类型 + 参数列表"
      }
    ],
    "reference": "资料/review-01-50.html#q20",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：20. B"
  },
  {
    "id": "review-21",
    "source": "100道复习题",
    "number": "21",
    "kind": "选择题",
    "question": "21. [单选] 以下哪个是合法的重载？\n A. static int f(int a) 和 static double f(int a)\n B. static int f(int a) 和 static int f(double a)\n C. static int f(int a) 和 static int f(int b)\n D. static int f(int a) 和 static void f(int a)",
    "answer": "B",
    "explanation": "21. B\n重载要求参数类型列表不同；仅改返回类型或参数名称不能构\n成重载。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "21. [单选] 以下哪个是合法的重载？",
    "options": [
      {
        "value": "A",
        "text": "static int f(int a) 和 static double f(int a)"
      },
      {
        "value": "B",
        "text": "static int f(int a) 和 static int f(double a)"
      },
      {
        "value": "C",
        "text": "static int f(int a) 和 static int f(int b)"
      },
      {
        "value": "D",
        "text": "static int f(int a) 和 static void f(int a)"
      }
    ],
    "reference": "资料/review-01-50.html#q21",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：21. B"
  },
  {
    "id": "review-22",
    "source": "100道复习题",
    "number": "22",
    "kind": "选择题",
    "question": "22. [单选] 关于可变参数 int... nums，以下说法错误的\n是？\n A. 在方法内部 nums 就是数组\n B. 可以传多个 int 实参\n C. 可以放在参数列表任意位置\n D. 一个方法只能有一个可变参数",
    "answer": "C",
    "explanation": "22. C\n可变参数必须是最后一个形参，每个方法至多一个；方法体内\n按数组处理。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "22. [单选] 关于可变参数 int... nums，以下说法错误的\n是？",
    "options": [
      {
        "value": "A",
        "text": "在方法内部 nums 就是数组"
      },
      {
        "value": "B",
        "text": "可以传多个 int 实参"
      },
      {
        "value": "C",
        "text": "可以放在参数列表任意位置"
      },
      {
        "value": "D",
        "text": "一个方法只能有一个可变参数"
      }
    ],
    "reference": "资料/review-01-50.html#q22",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：22. C"
  },
  {
    "id": "review-23",
    "source": "100道复习题",
    "number": "23",
    "kind": "选择题",
    "question": "23. [单选] 递归方法必须满足什么条件，否则会栈溢出？\n A. 必须有返回值\n B. 必须有出口，且每次调用更接近出口\n C. 必须使用循环\n D. 必须传递数组",
    "answer": "B",
    "explanation": "23. B\n需要可达的终止条件，并让递归向终止条件推进；实际输入和\n递归深度也须合理。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "23. [单选] 递归方法必须满足什么条件，否则会栈溢出？",
    "options": [
      {
        "value": "A",
        "text": "必须有返回值"
      },
      {
        "value": "B",
        "text": "必须有出口，且每次调用更接近出口"
      },
      {
        "value": "C",
        "text": "必须使用循环"
      },
      {
        "value": "D",
        "text": "必须传递数组"
      }
    ],
    "reference": "资料/review-01-50.html#q23",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：23. B"
  },
  {
    "id": "review-24",
    "source": "100道复习题",
    "number": "24",
    "kind": "选择题",
    "question": "24. [单选] 以下哪个数组创建写法是错误的？\n A. int[] a = new int[5];\n B. int[] b = {3, 1, 4, 1, 5};\n C. int[] c = new int[]{3, 1, 4};\n D. int[] d = new int[3]{3, 1, 4};",
    "answer": "D",
    "explanation": "24. D\n数组初始化列表不能同时搭配显式数组长度；new int[3]{3, 1,\n4} 不合法，可写 new int[]{3, 1, 4}，由初始化列表确定数组长\n度。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "24. [单选] 以下哪个数组创建写法是错误的？",
    "options": [
      {
        "value": "A",
        "text": "int[] a = new int[5];"
      },
      {
        "value": "B",
        "text": "int[] b = {3, 1, 4, 1, 5};"
      },
      {
        "value": "C",
        "text": "int[] c = new int[]{3, 1, 4};"
      },
      {
        "value": "D",
        "text": "int[] d = new int[3]{3, 1, 4};"
      }
    ],
    "reference": "资料/review-01-50.html#q24",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：24. D"
  },
  {
    "id": "review-25",
    "source": "100道复习题",
    "number": "25",
    "kind": "选择题",
    "question": "25. [单选] 关于数组，以下说法正确的是？\n A. 数组创建后可以动态变长\n B. arr.length 是方法，要写 arr.length()\n C. 数组下标从 0 到 length-1\n D. 数组不是对象",
    "answer": "C",
    "explanation": "25. C\n数组创建后长度固定。length 是字段，而不是方法，因此不能\n加 ()：应写 arr.length，不能写 arr.length()。数组本身是对\n象，下标范围为 0 至 length-1。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "25. [单选] 关于数组，以下说法正确的是？",
    "options": [
      {
        "value": "A",
        "text": "数组创建后可以动态变长"
      },
      {
        "value": "B",
        "text": "arr.length 是方法，要写 arr.length()"
      },
      {
        "value": "C",
        "text": "数组下标从 0 到 length-1"
      },
      {
        "value": "D",
        "text": "数组不是对象"
      }
    ],
    "reference": "资料/review-01-50.html#q25",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：25. C"
  },
  {
    "id": "review-26",
    "source": "100道复习题",
    "number": "26",
    "kind": "选择题",
    "question": "26. [单选] 二维数组 int[][] a = new int[3][4]; 中，\na.length 和 a[0].length 分别是？\n A. 3 和 4\n B. 4 和 3\n C. 3 和 3\n D. 4 和 4",
    "answer": "A",
    "explanation": "26. A\n外层数组长度为 3，每个已创建的内层数组长度为 4。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "26. [单选] 二维数组 int[][] a = new int[3][4]; 中，\na.length 和 a[0].length 分别是？",
    "options": [
      {
        "value": "A",
        "text": "3 和 4"
      },
      {
        "value": "B",
        "text": "4 和 3"
      },
      {
        "value": "C",
        "text": "3 和 3"
      },
      {
        "value": "D",
        "text": "4 和 4"
      }
    ],
    "reference": "资料/review-01-50.html#q26",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：26. A"
  },
  {
    "id": "review-27",
    "source": "100道复习题",
    "number": "27",
    "kind": "选择题",
    "question": "27. [单选] 以下程序的输出是什么？\n\n public class Test {\n     static void swap(int a, int b) {\n         int temp = a;\n         a = b;\n         b = temp;\n     }\n     public static void main(String[] args) {\n         int a = 1;\n         int b = 2;\n         swap(a, b);\n         System.out.println(a + \" \" + b);\n     }\n }\n A. 2 1\n B. 2 2\n C. 1 2\n D. 1 1",
    "answer": "C",
    "explanation": "27. C\nJava 按值传递；交换的是形参副本，不影响 main 中的 a、\nb，因此输出 1 2。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "27. [单选] 以下程序的输出是什么？\n\n public class Test {\n     static void swap(int a, int b) {\n         int temp = a;\n         a = b;\n         b = temp;\n     }\n     public static void main(String[] args) {\n         int a = 1;\n         int b = 2;\n         swap(a, b);\n         System.out.println(a + \" \" + b);\n     }\n }",
    "options": [
      {
        "value": "A",
        "text": "2 1"
      },
      {
        "value": "B",
        "text": "2 2"
      },
      {
        "value": "C",
        "text": "1 2"
      },
      {
        "value": "D",
        "text": "1 1"
      }
    ],
    "reference": "资料/review-01-50.html#q27",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：27. C"
  },
  {
    "id": "review-28",
    "source": "100道复习题",
    "number": "28",
    "kind": "选择题",
    "question": "28. [单选] 以下代码的输出是什么？\n\n java.util.List<Integer> list =\n     new java.util.ArrayList<>(\n         java.util.Arrays.asList(1, 2, 3));\n list.remove(1);\n System.out.println(list);\n list.remove(Integer.valueOf(1));\n System.out.println(list);\n A. 依次为 [1, 3]、[3]\n B. 依次为 [2, 3]、[2, 3]\n C. 依次为 [1, 3]、[1]\n D. 依次为 [2, 3]、[3]",
    "answer": "A",
    "explanation": "28. A\nremove(1) 选择按索引删除，删去 2；remove(\nInteger.valueOf(1)) 选择按元素删除，删去 1。依次为 [1,\n3]、[3]。\n\n第 4 章 类、对象与封装",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "28. [单选] 以下代码的输出是什么？\n\n java.util.List<Integer> list =\n     new java.util.ArrayList<>(\n         java.util.Arrays.asList(1, 2, 3));\n list.remove(1);\n System.out.println(list);\n list.remove(Integer.valueOf(1));\n System.out.println(list);",
    "options": [
      {
        "value": "A",
        "text": "依次为 [1, 3]、[3]"
      },
      {
        "value": "B",
        "text": "依次为 [2, 3]、[2, 3]"
      },
      {
        "value": "C",
        "text": "依次为 [1, 3]、[1]"
      },
      {
        "value": "D",
        "text": "依次为 [2, 3]、[3]"
      }
    ],
    "reference": "资料/review-01-50.html#q28",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：28. A"
  },
  {
    "id": "review-29",
    "source": "100道复习题",
    "number": "29",
    "kind": "选择题",
    "question": "29. [单选] 有一个类 A，下面是其构造器声明，正确的\n是（）。\n A. void A() {}\n B. A f(A a) { return a; }\n C. void A(int x) {}\n D. A() {}",
    "answer": "D",
    "explanation": "29. D\n构造器与类同名，且不声明返回类型；void A() 是普通方法，A\nf(...) 也是普通方法。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "29. [单选] 有一个类 A，下面是其构造器声明，正确的\n是（）。",
    "options": [
      {
        "value": "A",
        "text": "void A() {}"
      },
      {
        "value": "B",
        "text": "A f(A a) { return a; }"
      },
      {
        "value": "C",
        "text": "void A(int x) {}"
      },
      {
        "value": "D",
        "text": "A() {}"
      }
    ],
    "reference": "资料/review-01-50.html#q29",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：29. D"
  },
  {
    "id": "review-30",
    "source": "100道复习题",
    "number": "30",
    "kind": "选择题",
    "question": "30. [单选] 关于构造器，下列说法正确的是（ ）。\n A. 构造器可以有返回值\n B. 构造器必须与类名相同\n C. 构造器必须用 void 声明\n D. 一个类只能有一个构造器",
    "answer": "B",
    "explanation": "30. B\n构造器必须与类名相同，无返回类型，可以通过参数列表不同\n进行重载。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "30. [单选] 关于构造器，下列说法正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "构造器可以有返回值"
      },
      {
        "value": "B",
        "text": "构造器必须与类名相同"
      },
      {
        "value": "C",
        "text": "构造器必须用 void 声明"
      },
      {
        "value": "D",
        "text": "一个类只能有一个构造器"
      }
    ],
    "reference": "资料/review-01-50.html#q30",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：30. B"
  },
  {
    "id": "review-31",
    "source": "100道复习题",
    "number": "31",
    "kind": "选择题",
    "question": "31. [单选] 下面关于方法的说法，不正确的是（ ）。\n A. Java 中构造器名必须和类名相同\n B. 方法体是对方法的实现，包括变量声明和合法语句\n C. 如果一个类定义了构造器，仍可以使用该类的默认构造器\n D. 类的私有方法不能被其他类直接访问",
    "answer": "C",
    "explanation": "31. C\n只要显式声明了任意构造器，编译器就不再自动提供默认无参\n构造器。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "31. [单选] 下面关于方法的说法，不正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Java 中构造器名必须和类名相同"
      },
      {
        "value": "B",
        "text": "方法体是对方法的实现，包括变量声明和合法语句"
      },
      {
        "value": "C",
        "text": "如果一个类定义了构造器，仍可以使用该类的默认构造器"
      },
      {
        "value": "D",
        "text": "类的私有方法不能被其他类直接访问"
      }
    ],
    "reference": "资料/review-01-50.html#q31",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：31. C"
  },
  {
    "id": "review-32",
    "source": "100道复习题",
    "number": "32",
    "kind": "选择题",
    "question": "32. [单选] 如果一个类已经定义了 Student(String nam\ne)，还想使用 new Student()，应该怎么做（ ）。\n A. 直接使用，Java 会自动提供\n B. 再定义一个 Student() {}\n C. 把 Student(String name) 改成 void Student(String\n name)\n D. 不能实现",
    "answer": "B",
    "explanation": "32. B\n需要显式补写无参构造器 Student()；给构造器加 void 会将其\n变成普通方法。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "32. [单选] 如果一个类已经定义了 Student(String nam\ne)，还想使用 new Student()，应该怎么做（ ）。",
    "options": [
      {
        "value": "A",
        "text": "直接使用，Java 会自动提供"
      },
      {
        "value": "B",
        "text": "再定义一个 Student() {}"
      },
      {
        "value": "C",
        "text": "把 Student(String name) 改成 void Student(String\n name)"
      },
      {
        "value": "D",
        "text": "不能实现"
      }
    ],
    "reference": "资料/review-01-50.html#q32",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：32. B"
  },
  {
    "id": "review-33",
    "source": "100道复习题",
    "number": "33",
    "kind": "选择题",
    "question": "33. [单选] 参数和字段重名时，用哪个关键字区分？\n A. super\n B. this\n C. self\n D. that",
    "answer": "B",
    "explanation": "33. B\nthis 表示当前对象，可用 this.字段名 区分同名参数与实例字\n段。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "33. [单选] 参数和字段重名时，用哪个关键字区分？",
    "options": [
      {
        "value": "A",
        "text": "super"
      },
      {
        "value": "B",
        "text": "this"
      },
      {
        "value": "C",
        "text": "self"
      },
      {
        "value": "D",
        "text": "that"
      }
    ],
    "reference": "资料/review-01-50.html#q33",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：33. B"
  },
  {
    "id": "review-34",
    "source": "100道复习题",
    "number": "34",
    "kind": "选择题",
    "question": "34. [单选] 实例字段和静态字段的区别是（ ）。\n A. 实例字段全类一份\n B. 静态字段每个对象一份\n C. 实例字段每个对象一份，静态字段全类一份\n D. 没有区别",
    "answer": "C",
    "explanation": "34. C\n每个对象各有实例字段；同一类的静态字段由这些对象共享。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "34. [单选] 实例字段和静态字段的区别是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "实例字段全类一份"
      },
      {
        "value": "B",
        "text": "静态字段每个对象一份"
      },
      {
        "value": "C",
        "text": "实例字段每个对象一份，静态字段全类一份"
      },
      {
        "value": "D",
        "text": "没有区别"
      }
    ],
    "reference": "资料/review-01-50.html#q34",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：34. C"
  },
  {
    "id": "review-35",
    "source": "100道复习题",
    "number": "35",
    "kind": "选择题",
    "question": "35. [单选] 为什么 main 方法必须是 static？\n A. 因为程序启动时没有对象\n B. 因为 main 是关键字\n C. 因为 main 不能有返回值\n D. 因为 main 属于类",
    "answer": "",
    "explanation": "35. A（传统入口）\n传统 public static void main(String[] args) 可由 JVM 无需先\n构造实例而调用。Java 25 也支持实例 main，故题干不是所有\nJava 版本下的普遍要求。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "35. [单选] 为什么 main 方法必须是 static？",
    "options": [
      {
        "value": "A",
        "text": "因为程序启动时没有对象"
      },
      {
        "value": "B",
        "text": "因为 main 是关键字"
      },
      {
        "value": "C",
        "text": "因为 main 不能有返回值"
      },
      {
        "value": "D",
        "text": "因为 main 属于类"
      }
    ],
    "reference": "资料/review-01-50.html#q35",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：35. A（传统入口）",
    "dispute": "文件答案为 A，采用传统静态 main 入口的教学解释。D 也陈述了静态方法属于类的事实，题目对“为什么”的排他性不够清楚，故不自动判分。"
  },
  {
    "id": "review-36",
    "source": "100道复习题",
    "number": "36",
    "kind": "选择题",
    "question": "36. [单选] 定义一个无返回值的方法 f，使得使用类名就能\n访问该方法，该方法头的形式是（ ）。\n A. abstract void f()\n B. final void f()\n C. static void f()\n D. public void f()",
    "answer": "C",
    "explanation": "36. C\nstatic 方法属于类，可通过类名调用；void 表示没有返回值。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "36. [单选] 定义一个无返回值的方法 f，使得使用类名就能\n访问该方法，该方法头的形式是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "abstract void f()"
      },
      {
        "value": "B",
        "text": "final void f()"
      },
      {
        "value": "C",
        "text": "static void f()"
      },
      {
        "value": "D",
        "text": "public void f()"
      }
    ],
    "reference": "资料/review-01-50.html#q36",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：36. C"
  },
  {
    "id": "review-37",
    "source": "100道复习题",
    "number": "37",
    "kind": "选择题",
    "question": "37. [单选] 下面关于 static 的说法，正确的是（ ）。\n A. 静态方法中可以直接访问实例字段\n B. 静态字段每个对象一份\n C. 静态成员属于类，不属于某个对象\n D. 静态方法必须通过对象调用",
    "answer": "C",
    "explanation": "37. C\n静态成员属于类；静态方法不能脱离对象引用直接访问实例字\n段，也不要求通过对象调用。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "37. [单选] 下面关于 static 的说法，正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "静态方法中可以直接访问实例字段"
      },
      {
        "value": "B",
        "text": "静态字段每个对象一份"
      },
      {
        "value": "C",
        "text": "静态成员属于类，不属于某个对象"
      },
      {
        "value": "D",
        "text": "静态方法必须通过对象调用"
      }
    ],
    "reference": "资料/review-01-50.html#q37",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：37. C"
  },
  {
    "id": "review-38",
    "source": "100道复习题",
    "number": "38",
    "kind": "选择题",
    "question": "38. [单选] 封装的主要目的是什么？\n A. 提高运行速度\n B. 隐藏实现细节，保护数据\n C. 减少代码量\n D. 方便继承",
    "answer": "B",
    "explanation": "38. B\n封装通过访问控制隐藏实现，维护数据约束，对外提供受控操\n作。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "38. [单选] 封装的主要目的是什么？",
    "options": [
      {
        "value": "A",
        "text": "提高运行速度"
      },
      {
        "value": "B",
        "text": "隐藏实现细节，保护数据"
      },
      {
        "value": "C",
        "text": "减少代码量"
      },
      {
        "value": "D",
        "text": "方便继承"
      }
    ],
    "reference": "资料/review-01-50.html#q38",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：38. B"
  },
  {
    "id": "review-39",
    "source": "100道复习题",
    "number": "39",
    "kind": "选择题",
    "question": "39. [单选] 下面哪种访问控制修饰符修饰的成员只允许在本\n类中访问？\n A. private\n B. package（默认）\n C. protected\n D. public",
    "answer": "A",
    "explanation": "39. A\n入门答案为 private。严格说，同一顶层类内的嵌套类之间也允\n许访问彼此的 private 成员。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "39. [单选] 下面哪种访问控制修饰符修饰的成员只允许在本\n类中访问？",
    "options": [
      {
        "value": "A",
        "text": "private"
      },
      {
        "value": "B",
        "text": "package（默认）"
      },
      {
        "value": "C",
        "text": "protected"
      },
      {
        "value": "D",
        "text": "public"
      }
    ],
    "reference": "资料/review-01-50.html#q39",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：39. A"
  },
  {
    "id": "review-40",
    "source": "100道复习题",
    "number": "40",
    "kind": "选择题",
    "question": "40. [单选] 关于访问控制，下列说法不正确的是（ ）。\n A. private 只能本类访问\n B. protected 同包和子类可访问\n C. 默认权限同包可访问\n D. public 只能同包访问",
    "answer": "",
    "explanation": "40. D\n四种成员访问权限可按范围由小到大对比：\nprivate：本类内可访问，其他普通类不能直接访问。\n默认权限（不写修饰符）：同一个包内可访问，跨包子类也不\n能直接访问。\nprotected：同包内可访问；跨包时，子类可在其内部按继承规\n则访问。\npublic：同包、跨包均可访问，所以“public 只能同包访问”\n错误，选 D。\n跨包 protected 的额外限制：对子类中的实例成员访问，须通\n过该子类或其子类型的对象引用，不能通过任意父类对象引用\n访问。上述访问还需满足所属类型可访问、适用的模块导出等\n条件；同一顶层类内的嵌套类之间另有 private 访问规则。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "40. [单选] 关于访问控制，下列说法不正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "private 只能本类访问"
      },
      {
        "value": "B",
        "text": "protected 同包和子类可访问"
      },
      {
        "value": "C",
        "text": "默认权限同包可访问"
      },
      {
        "value": "D",
        "text": "public 只能同包访问"
      }
    ],
    "reference": "资料/review-01-50.html#q40",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：40. D",
    "dispute": "文件答案为 D；A 的“private 只能本类访问”按严格字面也有嵌套类访问的例外，故不强制单选。"
  },
  {
    "id": "review-41",
    "source": "100道复习题",
    "number": "41",
    "kind": "选择题",
    "question": "41. [单选] 关于包的说法，正确的是（ ）。\n A. package 语句必须放在文件第一行\n B. 包名必须大写\n C. import 可以导入所有类\n D. 包没有命名空间作用",
    "answer": "",
    "explanation": "41. 无完全准确选项（课堂意图 A）\npackage 应位于 import 和类型声明之前，但前面允许注释、\n空行及适用的包注解，不必在物理第一行。包名通常小写；\nimport 不突破访问控制，也不会递归导入子包。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "41. [单选] 关于包的说法，正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "package 语句必须放在文件第一行"
      },
      {
        "value": "B",
        "text": "包名必须大写"
      },
      {
        "value": "C",
        "text": "import 可以导入所有类"
      },
      {
        "value": "D",
        "text": "包没有命名空间作用"
      }
    ],
    "reference": "资料/review-01-50.html#q41",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：41. 无完全准确选项（课堂意图 A）",
    "dispute": "文件指出没有完全准确的选项，A 是可能的课堂意图。package 前可以有注释、空行及适用的包注解，不要求是物理第一行；因此不自动判分。"
  },
  {
    "id": "review-42",
    "source": "100道复习题",
    "number": "42",
    "kind": "选择题",
    "question": "42. [单选] 以下代码的输出是什么？\n\n String a = \"Java\";\n String b = new String(\"Java\");\n System.out.println(a == b);\n System.out.println(a.equals(b));\n A. 依次为 true、true\n B. 依次为 false、false\n C. 依次为 true、false\n D. 依次为 false、true",
    "answer": "D",
    "explanation": "42. D\na 与 b 指向不同的 String 对象；== 比较字符串对象的引用（\n可理解为是否指向同一对象的“地址”），因此结果为 false。\nequals 比较字符串内容，两者内容都是 Java，所以结果为\ntrue。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "42. [单选] 以下代码的输出是什么？\n\n String a = \"Java\";\n String b = new String(\"Java\");\n System.out.println(a == b);\n System.out.println(a.equals(b));",
    "options": [
      {
        "value": "A",
        "text": "依次为 true、true"
      },
      {
        "value": "B",
        "text": "依次为 false、false"
      },
      {
        "value": "C",
        "text": "依次为 true、false"
      },
      {
        "value": "D",
        "text": "依次为 false、true"
      }
    ],
    "reference": "资料/review-01-50.html#q42",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：42. D"
  },
  {
    "id": "review-43",
    "source": "100道复习题",
    "number": "43",
    "kind": "选择题",
    "question": "43. [单选] 以下代码的输出是什么？\n\n String a = \"ab\";\n String b = \"a\" + \"b\";\n String x = \"a\";\n String c = x + \"b\";\n System.out.println(a == b);\n System.out.println(a == c);\n A. 依次为 true、true\n B. 依次为 true、false\n C. 依次为 false、true\n D. 依次为 false、false",
    "answer": "B",
    "explanation": "43. B\n常量表达式拼接在编译期完成并驻留；使用非 final 变量的拼接\n在运行时产生不同引用，所以依次 true、false。\n\n第 5 章 继承与多态",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "43. [单选] 以下代码的输出是什么？\n\n String a = \"ab\";\n String b = \"a\" + \"b\";\n String x = \"a\";\n String c = x + \"b\";\n System.out.println(a == b);\n System.out.println(a == c);",
    "options": [
      {
        "value": "A",
        "text": "依次为 true、true"
      },
      {
        "value": "B",
        "text": "依次为 true、false"
      },
      {
        "value": "C",
        "text": "依次为 false、true"
      },
      {
        "value": "D",
        "text": "依次为 false、false"
      }
    ],
    "reference": "资料/review-01-50.html#q43",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：43. B"
  },
  {
    "id": "review-44",
    "source": "100道复习题",
    "number": "44",
    "kind": "选择题",
    "question": "44. [单选] 关于继承，下列说法正确的是（ ）。\n A. Java 支持一个类继承多个直接父类\n B. 子类可以继承父类的私有成员并直接访问\n C. 子类可以继承父类的公有和受保护成员\n D. 构造器可以被继承",
    "answer": "C",
    "explanation": "44. C\n类只能有一个直接父类；构造器不被继承，父类 private 成员\n不能由子类直接访问。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "44. [单选] 关于继承，下列说法正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Java 支持一个类继承多个直接父类"
      },
      {
        "value": "B",
        "text": "子类可以继承父类的私有成员并直接访问"
      },
      {
        "value": "C",
        "text": "子类可以继承父类的公有和受保护成员"
      },
      {
        "value": "D",
        "text": "构造器可以被继承"
      }
    ],
    "reference": "资料/review-01-50.html#q44",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：44. C"
  },
  {
    "id": "review-45",
    "source": "100道复习题",
    "number": "45",
    "kind": "选择题",
    "question": "45. [单选] 关于 Java 继承，下列说法错误的是（ ）。\n A. Java 只支持单继承\n B. 所有类都直接或间接继承 Object\n C. 子类可以继承父类的构造器\n D. 私有字段存在于子类对象中，但子类不能直接访问",
    "answer": "",
    "explanation": "45. C\n构造器不能被继承。B 按“除 Object 自身外的其他类”理解；\nObject 是根类，本身没有父类。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "45. [单选] 关于 Java 继承，下列说法错误的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Java 只支持单继承"
      },
      {
        "value": "B",
        "text": "所有类都直接或间接继承 Object"
      },
      {
        "value": "C",
        "text": "子类可以继承父类的构造器"
      },
      {
        "value": "D",
        "text": "私有字段存在于子类对象中，但子类不能直接访问"
      }
    ],
    "reference": "资料/review-01-50.html#q45",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：45. C",
    "dispute": "文件答案为 C；但 B 的“所有类都继承 Object”严格包含 Object 自身时不成立，Object 是根类。按课堂常规理解可选 C，故不自动判分。"
  },
  {
    "id": "review-46",
    "source": "100道复习题",
    "number": "46",
    "kind": "判断题",
    "question": "46. [判断] 可以使用 super 关键字来访问父类的构造方\n法。\n A. 对\n B. 错",
    "answer": "A",
    "explanation": "46. A（对）\n可在子类构造器中用 super(...) 调用父类构造器；不是通过普通\n对象方法调用构造器。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "46. [判断] 可以使用 super 关键字来访问父类的构造方\n法。",
    "options": [
      {
        "value": "A",
        "text": "对"
      },
      {
        "value": "B",
        "text": "错"
      }
    ],
    "reference": "资料/review-01-50.html#q46",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：46. A（对）"
  },
  {
    "id": "review-47",
    "source": "100道复习题",
    "number": "47",
    "kind": "判断题",
    "question": "47. [判断] 使用 super 关键字调用父类的构造方法必须在\n子类构造方法的第一行。\n A. 对\n B. 错",
    "answer": "A",
    "explanation": "47. A（Java 8-21）；Java 25 不绝对\n传统规则要求显式 super(...) 或 this(...) 位于构造器首条语句。\nJava 25 支持受限制的构造器前置语句，因此需按版本判断。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "47. [判断] 使用 super 关键字调用父类的构造方法必须在\n子类构造方法的第一行。",
    "options": [
      {
        "value": "A",
        "text": "对"
      },
      {
        "value": "B",
        "text": "错"
      }
    ],
    "reference": "资料/review-01-50.html#q47",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：47. A（Java 8-21）；Java 25 不绝对"
  },
  {
    "id": "review-48",
    "source": "100道复习题",
    "number": "48",
    "kind": "选择题",
    "question": "48. [单选] 下列关于方法重写的说法，正确的是（ ）。\n A. 重写方法的参数列表可以与被重写方法不同\n B. 重写方法的返回类型可以是被重写方法返回类型的子类型\n C. 重写方法的访问权限可以比被重写方法更严格\n D. 重写方法必须用 @Override 注解标注",
    "answer": "B",
    "explanation": "48. B\n重写方法的返回类型可以是父类方法返回类型的子类型，这叫\n“返回类型协变”。例如父类方法返回 Animal，子类重写时可\n以返回 Dog（Dog 是 Animal 的子类）。重写不能缩小访问权\n限；@Override 有助于编译器检查，但不是重写的必要条件。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "48. [单选] 下列关于方法重写的说法，正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "重写方法的参数列表可以与被重写方法不同"
      },
      {
        "value": "B",
        "text": "重写方法的返回类型可以是被重写方法返回类型的子类型"
      },
      {
        "value": "C",
        "text": "重写方法的访问权限可以比被重写方法更严格"
      },
      {
        "value": "D",
        "text": "重写方法必须用 @Override 注解标注"
      }
    ],
    "reference": "资料/review-01-50.html#q48",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：48. B"
  },
  {
    "id": "review-49",
    "source": "100道复习题",
    "number": "49",
    "kind": "选择题",
    "question": "49. [单选] 关于 super 关键字，下列说法正确的是（ ）。\n A. super() 可以出现在构造器的任意位置\n B. 静态方法中可以使用 super 关键字\n C. super.方法名() 总是从直接父类开始向上查找方法实现\n D. 若子类构造器中既无 super() 又无 this()，则父类无参构造\n器不会被调用",
    "answer": "C",
    "explanation": "49. C\nsuper.方法名() 从直接父类开始进行父类方法查找。传统构造\n规则下，super()/this() 不能放在任意位置；静态上下文没有\nsuper。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "49. [单选] 关于 super 关键字，下列说法正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "super() 可以出现在构造器的任意位置"
      },
      {
        "value": "B",
        "text": "静态方法中可以使用 super 关键字"
      },
      {
        "value": "C",
        "text": "super.方法名() 总是从直接父类开始向上查找方法实现"
      },
      {
        "value": "D",
        "text": "若子类构造器中既无 super() 又无 this()，则父类无参构造\n器不会被调用"
      }
    ],
    "reference": "资料/review-01-50.html#q49",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：49. C"
  },
  {
    "id": "review-50",
    "source": "100道复习题",
    "number": "50",
    "kind": "选择题",
    "question": "50. [单选] 子类构造器中，如果没有显式写 super() 或 this\n()，则（ ）。\n A. 编译器自动插入 super()\n B. 编译器自动插入 this()\n C. 父类构造器不会被调用\n D. 编译一定报错",
    "answer": "A",
    "explanation": "50. A\n普通子类构造器未显式委托时，编译器隐式调用 super()；若父\n类没有可访问的无参构造器，编译失败。Object 本身等特殊情\n形不在此题入门语境内。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "50. [单选] 子类构造器中，如果没有显式写 super() 或 this\n()，则（ ）。",
    "options": [
      {
        "value": "A",
        "text": "编译器自动插入 super()"
      },
      {
        "value": "B",
        "text": "编译器自动插入 this()"
      },
      {
        "value": "C",
        "text": "父类构造器不会被调用"
      },
      {
        "value": "D",
        "text": "编译一定报错"
      }
    ],
    "reference": "资料/review-01-50.html#q50",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：50. A"
  },
  {
    "id": "review-51",
    "source": "100道复习题",
    "number": "51",
    "kind": "选择题",
    "question": "51. [单选] 关于方法重写，下列说法错误的是（ ）。\n A. 方法签名必须相同\n B. 访问权限不能变得更严格\n C. 返回类型必须完全相同，不能是子类型\n D. 抛出的受检异常不能更宽",
    "answer": "C",
    "explanation": "51. C\n方法签名在本题入门语境下指“方法名 + 形参类型列表”，不\n包括返回类型、形参名称和访问修饰符。方法重写是子类为继\n承的、可重写的实例方法提供新的实现，要求方法名和形参类\n型列表相同。重写可以返回父类返回类型的子类型，例如\nAnimal 改为 Dog，所以 C 错误；访问权限不能收紧，抛出的\n受检异常范围也不能扩大。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "51. [单选] 关于方法重写，下列说法错误的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "方法签名必须相同"
      },
      {
        "value": "B",
        "text": "访问权限不能变得更严格"
      },
      {
        "value": "C",
        "text": "返回类型必须完全相同，不能是子类型"
      },
      {
        "value": "D",
        "text": "抛出的受检异常不能更宽"
      }
    ],
    "reference": "资料/review-51-100.html#q51",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：51. C"
  },
  {
    "id": "review-52",
    "source": "100道复习题",
    "number": "52",
    "kind": "自答题",
    "question": "52. [填空] Java 语言中，用于判断某个对象是否是某个类\n的实例的运算符是 ______。",
    "answer": "",
    "explanation": "52. instanceof\ninstanceof 用于运行时类型测试；对 null 进行测试得到 fals\ne。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "reference": "资料/review-51-100.html#q52",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：52. instanceof"
  },
  {
    "id": "review-53",
    "source": "100道复习题",
    "number": "53",
    "kind": "选择题",
    "question": "53. [单选] 执行向下转型时若类型不匹配，运行时会抛\n出（）异常。\n A. NullPointerException\n B. ClassCastException\n C. ClassNotFoundException\n D. IllegalArgumentException",
    "answer": "B",
    "explanation": "53. B\n将实际不兼容的对象强制转换为目标引用类型时，运行时抛出\nClassCastException。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "53. [单选] 执行向下转型时若类型不匹配，运行时会抛\n出（）异常。",
    "options": [
      {
        "value": "A",
        "text": "NullPointerException"
      },
      {
        "value": "B",
        "text": "ClassCastException"
      },
      {
        "value": "C",
        "text": "ClassNotFoundException"
      },
      {
        "value": "D",
        "text": "IllegalArgumentException"
      }
    ],
    "reference": "资料/review-51-100.html#q53",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：53. B"
  },
  {
    "id": "review-54",
    "source": "100道复习题",
    "number": "54",
    "kind": "选择题",
    "question": "54. [单选] 关于向上转型，下列说法正确的是（ ）。\n A. 必须使用强制类型转换\n B. 是自动、安全的类型转换\n C. 运行时一定抛出异常\n D. 只能发生在接口之间",
    "answer": "B",
    "explanation": "54. B\n子类型引用可自动转换为父类型引用，不改变对象本身，也不\n因该向上转换而失败。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "54. [单选] 关于向上转型，下列说法正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "必须使用强制类型转换"
      },
      {
        "value": "B",
        "text": "是自动、安全的类型转换"
      },
      {
        "value": "C",
        "text": "运行时一定抛出异常"
      },
      {
        "value": "D",
        "text": "只能发生在接口之间"
      }
    ],
    "reference": "资料/review-51-100.html#q54",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：54. B"
  },
  {
    "id": "review-55",
    "source": "100道复习题",
    "number": "55",
    "kind": "选择题",
    "question": "55. [单选] Animal a = new Dog(); a.eat(); 中，实际执\n行哪个 eat 方法取决于（ ）。\n A. 变量 a 的静态类型\n B. 变量 a 的动态类型\n C. 编译器的随机选择\n D. Dog 类是否 final",
    "answer": "B",
    "explanation": "55. B\n可被重写的实例方法采用动态分派，实际执行版本由对象的运\n行时类型决定。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "55. [单选] Animal a = new Dog(); a.eat(); 中，实际执\n行哪个 eat 方法取决于（ ）。",
    "options": [
      {
        "value": "A",
        "text": "变量 a 的静态类型"
      },
      {
        "value": "B",
        "text": "变量 a 的动态类型"
      },
      {
        "value": "C",
        "text": "编译器的随机选择"
      },
      {
        "value": "D",
        "text": "Dog 类是否 final"
      }
    ],
    "reference": "资料/review-51-100.html#q55",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：55. B"
  },
  {
    "id": "review-56",
    "source": "100道复习题",
    "number": "56",
    "kind": "选择题",
    "question": "56. [单选] 关于 final 修饰符，以下说法正确的是（ ）。\n A. final 类不能有子类，但其方法可以被重写\n B. final 方法不能被重写，也不能被重载\n C. final 引用变量指向的对象状态不能改变\n D. final 方法不能被子类重写，但可以被重载",
    "answer": "D",
    "explanation": "56. D\nfinal 方法不能被重写，但可重载；final 引用不能重新赋值，其\n对象内部状态仍可能改变。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "56. [单选] 关于 final 修饰符，以下说法正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "final 类不能有子类，但其方法可以被重写"
      },
      {
        "value": "B",
        "text": "final 方法不能被重写，也不能被重载"
      },
      {
        "value": "C",
        "text": "final 引用变量指向的对象状态不能改变"
      },
      {
        "value": "D",
        "text": "final 方法不能被子类重写，但可以被重载"
      }
    ],
    "reference": "资料/review-51-100.html#q56",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：56. D"
  },
  {
    "id": "review-57",
    "source": "100道复习题",
    "number": "57",
    "kind": "选择题",
    "question": "57. [单选] final 修饰的引用变量（ ）。\n A. 不能再指向其他对象\n B. 指向的对象内容也不能修改\n C. 只能修饰基本类型\n D. 等价于 static",
    "answer": "A",
    "explanation": "57. A\nfinal 修饰引用变量后，该变量一旦完成初始化，就不能再次赋\n值，也不能改为指向另一个对象；但它指向的对象仍可能被修\n改。例如 final int[] a = {1, 2}; 后，a[0] = 9; 合法，而 a =\nnew int[]{3}; 不合法。final 限制的是引用的重新赋值，不保证\n对象内容不可变。static 表示成员属于类、由对象共享，与能\n否重新赋值是两回事。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "57. [单选] final 修饰的引用变量（ ）。",
    "options": [
      {
        "value": "A",
        "text": "不能再指向其他对象"
      },
      {
        "value": "B",
        "text": "指向的对象内容也不能修改"
      },
      {
        "value": "C",
        "text": "只能修饰基本类型"
      },
      {
        "value": "D",
        "text": "等价于 static"
      }
    ],
    "reference": "资料/review-51-100.html#q57",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：57. A"
  },
  {
    "id": "review-58",
    "source": "100道复习题",
    "number": "58",
    "kind": "多选题",
    "question": "58. [多选] 下面描述正确的有（ ）。\n A. 包含一个抽象方法的类是 abstract 类\n B. 一个 abstract 类中可以有 final 方法\n C. 一个 static 方法可以是抽象的",
    "answer": "AB",
    "explanation": "58. A、B\nA、B 正确：含抽象方法的类必须声明为 abstract；抽象类可\n同时包含已实现的 final 方法。C 错误：abstract 方法没有方法\n体，要求具体子类通过重写提供实现；static 方法属于类，不\n参与实例方法的动态分派，也不能被子类重写，因此 static 与\nabstract 不能同时修饰同一个方法。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "58. [多选] 下面描述正确的有（ ）。",
    "options": [
      {
        "value": "A",
        "text": "包含一个抽象方法的类是 abstract 类"
      },
      {
        "value": "B",
        "text": "一个 abstract 类中可以有 final 方法"
      },
      {
        "value": "C",
        "text": "一个 static 方法可以是抽象的"
      }
    ],
    "reference": "资料/review-51-100.html#q58",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：58. A、B"
  },
  {
    "id": "review-59",
    "source": "100道复习题",
    "number": "59",
    "kind": "选择题",
    "question": "59. [单选] 下列关于抽象类的说法，错误的是（ ）。\n A. 抽象类可以包含非抽象方法\n B. 抽象类可以包含构造器（供子类通过 super 调用）\n C. 抽象类不能用 new 直接实例化\n D. 只要含有任何方法的类都必须声明为 abstract",
    "answer": "D",
    "explanation": "59. D\n含普通方法不要求类为 abstract；抽象类可以有构造器和具体\n方法，但不能直接实例化。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "59. [单选] 下列关于抽象类的说法，错误的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "抽象类可以包含非抽象方法"
      },
      {
        "value": "B",
        "text": "抽象类可以包含构造器（供子类通过 super 调用）"
      },
      {
        "value": "C",
        "text": "抽象类不能用 new 直接实例化"
      },
      {
        "value": "D",
        "text": "只要含有任何方法的类都必须声明为 abstract"
      }
    ],
    "reference": "资料/review-51-100.html#q59",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：59. D"
  },
  {
    "id": "review-60",
    "source": "100道复习题",
    "number": "60",
    "kind": "选择题",
    "question": "60. [单选] 抽象类中的抽象方法（ ）。\n A. 必须写方法体\n B. 只能被 static 修饰\n C. 没有方法体，由非抽象子类实现\n D. 不能被重写",
    "answer": "C",
    "explanation": "60. C\n抽象方法没有方法体；具体子类必须实现仍未实现的抽象方\n法，也可继承已有实现。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "60. [单选] 抽象类中的抽象方法（ ）。",
    "options": [
      {
        "value": "A",
        "text": "必须写方法体"
      },
      {
        "value": "B",
        "text": "只能被 static 修饰"
      },
      {
        "value": "C",
        "text": "没有方法体，由非抽象子类实现"
      },
      {
        "value": "D",
        "text": "不能被重写"
      }
    ],
    "reference": "资料/review-51-100.html#q60",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：60. C"
  },
  {
    "id": "review-61",
    "source": "100道复习题",
    "number": "61",
    "kind": "选择题",
    "question": "61. [单选] 关于 Object 类，下列说法正确的是（ ）。\n A. 只有显式写 extends Object 的类才继承 Object\n B. Object 是 Java 中所有类的直接或间接父类\n C. Object 类中的 equals 默认比较对象内容\n D. Object 类中的 toString 默认返回对象内容",
    "answer": "",
    "explanation": "61. B（根类语境）\n除 Object 自身外，所有类都直接或间接继承 Object。\nObject.equals 默认比较引用身份，toString 默认给出类名和\n哈希值形式的字符串。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "61. [单选] 关于 Object 类，下列说法正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "只有显式写 extends Object 的类才继承 Object"
      },
      {
        "value": "B",
        "text": "Object 是 Java 中所有类的直接或间接父类"
      },
      {
        "value": "C",
        "text": "Object 类中的 equals 默认比较对象内容"
      },
      {
        "value": "D",
        "text": "Object 类中的 toString 默认返回对象内容"
      }
    ],
    "reference": "资料/review-51-100.html#q61",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：61. B（根类语境）",
    "dispute": "文件答案为 B；但 Object 自身没有父类，“所有类”如果包含 Object 自己则不严谨，故不自动判分。"
  },
  {
    "id": "review-62",
    "source": "100道复习题",
    "number": "62",
    "kind": "选择题",
    "question": "62. [单选] 只重写 equals 而不重写 hashCode，可能导致\n（ ）。\n A. 编译错误\n B. 对象无法放入 HashSet 或 HashMap 并正确查找\n C. 对象不能调用 toString\n D. 对象不能向上转型",
    "answer": "B",
    "explanation": "62. B（意图）\n违反“equals 相等则 hashCode 相等”的约定，可能使哈希\n集合去重、查找或删除异常。对象仍可放入容器，并非一定完\n全无法存入。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "62. [单选] 只重写 equals 而不重写 hashCode，可能导致\n（ ）。",
    "options": [
      {
        "value": "A",
        "text": "编译错误"
      },
      {
        "value": "B",
        "text": "对象无法放入 HashSet 或 HashMap 并正确查找"
      },
      {
        "value": "C",
        "text": "对象不能调用 toString"
      },
      {
        "value": "D",
        "text": "对象不能向上转型"
      }
    ],
    "reference": "资料/review-51-100.html#q62",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：62. B（意图）"
  },
  {
    "id": "review-63",
    "source": "100道复习题",
    "number": "63",
    "kind": "选择题",
    "question": "63. [单选] 下列关于方法重写的说法，正确的是（ ）。\n A. 重写方法的参数列表可以与被重写方法不同\n B. 重写方法的返回类型可以是被重写方法返回类型的子类型\n C. 重写方法的访问权限可以比被重写方法更严格\n D. 重写方法必须用 @Override 注解标注",
    "answer": "B",
    "explanation": "63. B\n与第 48 题重复，按原课件保留。重写时，引用返回类型可以\n是父类方法返回类型的子类型；访问权限不能变得更严格，\n@Override 注解不是必要条件。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "63. [单选] 下列关于方法重写的说法，正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "重写方法的参数列表可以与被重写方法不同"
      },
      {
        "value": "B",
        "text": "重写方法的返回类型可以是被重写方法返回类型的子类型"
      },
      {
        "value": "C",
        "text": "重写方法的访问权限可以比被重写方法更严格"
      },
      {
        "value": "D",
        "text": "重写方法必须用 @Override 注解标注"
      }
    ],
    "reference": "资料/review-51-100.html#q63",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：63. B"
  },
  {
    "id": "review-64",
    "source": "100道复习题",
    "number": "64",
    "kind": "选择题",
    "question": "64. [单选] 关于抽象类与抽象方法，下列说法错误的\n是（ ）。\n A. 含有抽象方法的类必须声明为 abstract\n B. 抽象类不能使用 new 直接实例化\n C. 抽象类中不能包含普通方法\n D. 非抽象子类必须实现全部抽象方法",
    "answer": "C",
    "explanation": "64. C\n抽象类可以包含普通方法；具体子类须拥有全部必要实现，可\n以自行实现或继承实现。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "64. [单选] 关于抽象类与抽象方法，下列说法错误的\n是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "含有抽象方法的类必须声明为 abstract"
      },
      {
        "value": "B",
        "text": "抽象类不能使用 new 直接实例化"
      },
      {
        "value": "C",
        "text": "抽象类中不能包含普通方法"
      },
      {
        "value": "D",
        "text": "非抽象子类必须实现全部抽象方法"
      }
    ],
    "reference": "资料/review-51-100.html#q64",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：64. C"
  },
  {
    "id": "review-65",
    "source": "100道复习题",
    "number": "65",
    "kind": "选择题",
    "question": "65. [单选] 下列关于多态的说法，正确的是（ ）。\n A. 编译时看右边，运行时看左边\n B. 能调用哪些方法由引用变量的静态类型决定\n C. 实际执行哪个方法由引用变量的静态类型决定\n D. 字段访问与方法调用都采用动态绑定",
    "answer": "B",
    "explanation": "65. B\n编译时根据引用声明类型检查能调用的方法；运行时按对象实\n际类型分派重写的实例方法。字段访问不采用这种动态分派。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "65. [单选] 下列关于多态的说法，正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "编译时看右边，运行时看左边"
      },
      {
        "value": "B",
        "text": "能调用哪些方法由引用变量的静态类型决定"
      },
      {
        "value": "C",
        "text": "实际执行哪个方法由引用变量的静态类型决定"
      },
      {
        "value": "D",
        "text": "字段访问与方法调用都采用动态绑定"
      }
    ],
    "reference": "资料/review-51-100.html#q65",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：65. B"
  },
  {
    "id": "review-66",
    "source": "100道复习题",
    "number": "66",
    "kind": "选择题",
    "question": "66. [单选] 以下程序的输出是什么？\n\n class Parent {\n     int value = 1;\n     String name() {\n         return \"Parent\";\n     }\n }\n class Child extends Parent {\n     int value = 2;\n     @Override\n     String name() {\n         return \"Child\";\n     }\n }\n public class Test {\n     public static void main(String[] args) {\n         Parent p = new Child();\n         System.out.println(p.value);\n         System.out.println(p.name());\n     }\n }\n A. 依次为 2、Child\n B. 依次为 1、Child\n C. 依次为 1、Parent\n D. 依次为 2、Parent",
    "answer": "B",
    "explanation": "66. B\np.value 按声明类型 Parent 解析为 1；p.name() 动态调用\nChild 的重写版本，返回 Child。\n\n第 6 章 接口",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "66. [单选] 以下程序的输出是什么？\n\n class Parent {\n     int value = 1;\n     String name() {\n         return \"Parent\";\n     }\n }\n class Child extends Parent {\n     int value = 2;\n     @Override\n     String name() {\n         return \"Child\";\n     }\n }\n public class Test {\n     public static void main(String[] args) {\n         Parent p = new Child();\n         System.out.println(p.value);\n         System.out.println(p.name());\n     }\n }",
    "options": [
      {
        "value": "A",
        "text": "依次为 2、Child"
      },
      {
        "value": "B",
        "text": "依次为 1、Child"
      },
      {
        "value": "C",
        "text": "依次为 1、Parent"
      },
      {
        "value": "D",
        "text": "依次为 2、Parent"
      }
    ],
    "reference": "资料/review-51-100.html#q66",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：66. B"
  },
  {
    "id": "review-67",
    "source": "100道复习题",
    "number": "67",
    "kind": "选择题",
    "question": "67. [单选] 实现接口中的方法时，访问权限必须（ ）。\n A. 可以写成 private\n B. 可以写成 protected\n C. 至少为 public\n D. 必须写成 default",
    "answer": "C",
    "explanation": "67. C\n实现接口的 public 抽象方法时必须声明为 public，不能降低\n访问权限；此题不指接口私有辅助方法。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "67. [单选] 实现接口中的方法时，访问权限必须（ ）。",
    "options": [
      {
        "value": "A",
        "text": "可以写成 private"
      },
      {
        "value": "B",
        "text": "可以写成 protected"
      },
      {
        "value": "C",
        "text": "至少为 public"
      },
      {
        "value": "D",
        "text": "必须写成 default"
      }
    ],
    "reference": "资料/review-51-100.html#q67",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：67. C"
  },
  {
    "id": "review-68",
    "source": "100道复习题",
    "number": "68",
    "kind": "选择题",
    "question": "68. [单选] 关于接口中的 default 方法，下列说法正确的是\n（ ）。\n A. 实现类必须重写 default 方法\n B. 实现类可以直接继承 default 方法，也可以重写\n C. default 方法不能有方法体\n D. default 方法只能是静态方法",
    "answer": "B",
    "explanation": "68. B\ndefault 方法是接口中用 default 修饰、带方法体的实例方法，\n为实现类提供一份可复用的默认实现，也便于给接口增加能\n力。实现类通常可以直接继承或自行重写；若多个接口提供冲突\n的默认实现，则需按规则解决冲突，必要时显式重写。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "68. [单选] 关于接口中的 default 方法，下列说法正确的是\n（ ）。",
    "options": [
      {
        "value": "A",
        "text": "实现类必须重写 default 方法"
      },
      {
        "value": "B",
        "text": "实现类可以直接继承 default 方法，也可以重写"
      },
      {
        "value": "C",
        "text": "default 方法不能有方法体"
      },
      {
        "value": "D",
        "text": "default 方法只能是静态方法"
      }
    ],
    "reference": "资料/review-51-100.html#q68",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：68. B"
  },
  {
    "id": "review-69",
    "source": "100道复习题",
    "number": "69",
    "kind": "选择题",
    "question": "69. [单选] 下列接口定义正确的是（ ）。\n A. interface Flyable { void fly(); }\n B. class Flyable { void fly(); }\n C. interface Flyable { void fly() {} }，且没有 default/static\n D. interface Flyable { private void fly(); }",
    "answer": "A",
    "explanation": "69. A\n接口普通抽象方法可省略 public abstract。普通具体类中无方\n法体的方法需 abstract；接口私有方法必须有方法体。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "69. [单选] 下列接口定义正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "interface Flyable { void fly(); }"
      },
      {
        "value": "B",
        "text": "class Flyable { void fly(); }"
      },
      {
        "value": "C",
        "text": "interface Flyable { void fly() {} }，且没有 default/static"
      },
      {
        "value": "D",
        "text": "interface Flyable { private void fly(); }"
      }
    ],
    "reference": "资料/review-51-100.html#q69",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：69. A"
  },
  {
    "id": "review-70",
    "source": "100道复习题",
    "number": "70",
    "kind": "选择题",
    "question": "70. [单选] 定义 interface Shape { double area();\ndouble perimeter(); }，下列类声明正确的是（ ）。\n A. class Circle implements Shape {}\n B. class Circle implements Shape { public double area(){...} public double perimeter(){...} }\n C. class Circle extends Shape {}\n D. interface Circle implements Shape {}",
    "answer": "B",
    "explanation": "70. B\n具体实现类通过 implements 实现接口，并提供所需的 public\n方法。省略号表示方法体占位，不是可直接编译的完整代码。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "70. [单选] 定义 interface Shape { double area();\ndouble perimeter(); }，下列类声明正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "class Circle implements Shape {}"
      },
      {
        "value": "B",
        "text": "class Circle implements Shape { public double area(){...} public double perimeter(){...} }"
      },
      {
        "value": "C",
        "text": "class Circle extends Shape {}"
      },
      {
        "value": "D",
        "text": "interface Circle implements Shape {}"
      }
    ],
    "reference": "资料/review-51-100.html#q70",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：70. B"
  },
  {
    "id": "review-71",
    "source": "100道复习题",
    "number": "71",
    "kind": "选择题",
    "question": "71. [单选] 接口中定义的成员变量默认修饰符是（ ）。\n A. private static final\n B. public static final\n C. protected final\n D. public abstract",
    "answer": "B",
    "explanation": "71. B\n接口字段隐含 public static final，必须初始化。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "71. [单选] 接口中定义的成员变量默认修饰符是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "private static final"
      },
      {
        "value": "B",
        "text": "public static final"
      },
      {
        "value": "C",
        "text": "protected final"
      },
      {
        "value": "D",
        "text": "public abstract"
      }
    ],
    "reference": "资料/review-51-100.html#q71",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：71. B"
  },
  {
    "id": "review-72",
    "source": "100道复习题",
    "number": "72",
    "kind": "选择题",
    "question": "72. [单选] 接口中定义的方法默认修饰符是（ ）。\n A. public static final\n B. public abstract\n C. private abstract\n D. protected abstract",
    "answer": "B",
    "explanation": "72. B（普通抽象方法）\n接口普通无方法体方法隐含 public abstract；接口还可显式定\n义 default、static，以及 Java 9 起的 private 方法，不能一概\n而论。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "72. [单选] 接口中定义的方法默认修饰符是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "public static final"
      },
      {
        "value": "B",
        "text": "public abstract"
      },
      {
        "value": "C",
        "text": "private abstract"
      },
      {
        "value": "D",
        "text": "protected abstract"
      }
    ],
    "reference": "资料/review-51-100.html#q72",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：72. B（普通抽象方法）"
  },
  {
    "id": "review-73",
    "source": "100道复习题",
    "number": "73",
    "kind": "选择题",
    "question": "73. [单选] 关于接口扩展，下列说法正确的是（ ）。\n A. 接口只能 extends 一个接口\n B. 接口可以 extends 多个接口\n C. 接口可以 implements 多个接口\n D. 接口可以 extends 一个类",
    "answer": "B",
    "explanation": "73. B\n接口可通过 extends 继承多个接口；implements 用于类实现\n接口。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "73. [单选] 关于接口扩展，下列说法正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "接口只能 extends 一个接口"
      },
      {
        "value": "B",
        "text": "接口可以 extends 多个接口"
      },
      {
        "value": "C",
        "text": "接口可以 implements 多个接口"
      },
      {
        "value": "D",
        "text": "接口可以 extends 一个类"
      }
    ],
    "reference": "资料/review-51-100.html#q73",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：73. B"
  },
  {
    "id": "review-74",
    "source": "100道复习题",
    "number": "74",
    "kind": "选择题",
    "question": "74. [单选] 接口类型的表达式可以赋给 Object 类型的变\n量，原因是（ ）。\n A. 接口默认继承 Object\n B. 接口实现类的对象一定属于某个类，而所有类都继承\n Object\n C. 接口就是 Object 的子接口\n D. 编译器自动装箱",
    "answer": "B",
    "explanation": "74. B\n接口引用指向某个实现类的对象，而类层次以 Object 为根；\nnull 引用也可赋给 Object 变量。接口自身并非 extends\nObject。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "74. [单选] 接口类型的表达式可以赋给 Object 类型的变\n量，原因是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "接口默认继承 Object"
      },
      {
        "value": "B",
        "text": "接口实现类的对象一定属于某个类，而所有类都继承\n Object"
      },
      {
        "value": "C",
        "text": "接口就是 Object 的子接口"
      },
      {
        "value": "D",
        "text": "编译器自动装箱"
      }
    ],
    "reference": "资料/review-51-100.html#q74",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：74. B"
  },
  {
    "id": "review-75",
    "source": "100道复习题",
    "number": "75",
    "kind": "选择题",
    "question": "75. [单选] 若接口 X 和接口 Y 都定义了常量 int val，类 Z\n同时实现 X、Y，则访问 val 时（ ）。\n A. 直接写 val 即可\n B. 必须用 X.val 或 Y.val 限定\n C. 编译器自动选择 X.val\n D. 编译器自动选择 Y.val",
    "answer": "B",
    "explanation": "75. B\n多个接口的同名常量会使简单名称访问产生歧义；用接口名限\n定可以明确选择。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "75. [单选] 若接口 X 和接口 Y 都定义了常量 int val，类 Z\n同时实现 X、Y，则访问 val 时（ ）。",
    "options": [
      {
        "value": "A",
        "text": "直接写 val 即可"
      },
      {
        "value": "B",
        "text": "必须用 X.val 或 Y.val 限定"
      },
      {
        "value": "C",
        "text": "编译器自动选择 X.val"
      },
      {
        "value": "D",
        "text": "编译器自动选择 Y.val"
      }
    ],
    "reference": "资料/review-51-100.html#q75",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：75. B"
  },
  {
    "id": "review-76",
    "source": "100道复习题",
    "number": "76",
    "kind": "选择题",
    "question": "76. [单选] 两个接口中若存在方法名相同但参数列表不同的\n方法，类实现这两个接口时（ ）。\n A. 只能实现其中一个\n B. 需要分别实现这两个不同签名的方法\n C. 编译一定报错\n D. 只实现无参方法即可",
    "answer": "B",
    "explanation": "76. B\n参数列表不同形成不同签名；具体类需提供相应实现，也可以\n继承已有实现。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "76. [单选] 两个接口中若存在方法名相同但参数列表不同的\n方法，类实现这两个接口时（ ）。",
    "options": [
      {
        "value": "A",
        "text": "只能实现其中一个"
      },
      {
        "value": "B",
        "text": "需要分别实现这两个不同签名的方法"
      },
      {
        "value": "C",
        "text": "编译一定报错"
      },
      {
        "value": "D",
        "text": "只实现无参方法即可"
      }
    ],
    "reference": "资料/review-51-100.html#q76",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：76. B"
  },
  {
    "id": "review-77",
    "source": "100道复习题",
    "number": "77",
    "kind": "选择题",
    "question": "77. [单选] 接口 X 中方法声明为 void setup() throws\nSomeException;，接口 Y 中声明为 void setup();，类 Z\n同时实现 X、Y，则 Z 中实现 setup() 时（ ）。\n A. 必须声明抛出 SomeException\n B. 可以不声明抛出 SomeException\n C. 必须声明抛出 Exception\n D. 不能实现该方法",
    "answer": "B",
    "explanation": "77. B\n实现方法须同时满足两个接口的异常约束；若 SomeException\n是受检异常，不能在此实现中新增声明它。非受检异常不受相\n同限制。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "77. [单选] 接口 X 中方法声明为 void setup() throws\nSomeException;，接口 Y 中声明为 void setup();，类 Z\n同时实现 X、Y，则 Z 中实现 setup() 时（ ）。",
    "options": [
      {
        "value": "A",
        "text": "必须声明抛出 SomeException"
      },
      {
        "value": "B",
        "text": "可以不声明抛出 SomeException"
      },
      {
        "value": "C",
        "text": "必须声明抛出 Exception"
      },
      {
        "value": "D",
        "text": "不能实现该方法"
      }
    ],
    "reference": "资料/review-51-100.html#q77",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：77. B"
  },
  {
    "id": "review-78",
    "source": "100道复习题",
    "number": "78",
    "kind": "选择题",
    "question": "78. [单选] 关于接口的多重继承，下列说法正确的是（ ）。\n A. 接口只能继承一个接口\n B. 接口可以继承多个接口\n C. 类可以继承多个类\n D. 接口可以继承类",
    "answer": "B",
    "explanation": "78. B\n接口支持多重继承接口，但不能继承类；类不能继承多个直接\n父类。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "78. [单选] 关于接口的多重继承，下列说法正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "接口只能继承一个接口"
      },
      {
        "value": "B",
        "text": "接口可以继承多个接口"
      },
      {
        "value": "C",
        "text": "类可以继承多个类"
      },
      {
        "value": "D",
        "text": "接口可以继承类"
      }
    ],
    "reference": "资料/review-51-100.html#q78",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：78. B"
  },
  {
    "id": "review-79",
    "source": "100道复习题",
    "number": "79",
    "kind": "自答题",
    "question": "79. [填空] 填入“是”或者“否”。\n（1）实现接口的类是否可有非静态域，是否可有静态方\n法。（______）\n（2）一个类实现了某个接口，那么该类是否实现了它的所\n有超接口。（______）\n（3）一个类实现了某个接口，那么是否该类的所有子类也\n实现了此接口。（______）",
    "answer": "",
    "explanation": "79. （1）是；（2）是；（3）是\n实现类可有实例字段和静态方法；实现子接口意味着也是其超\n接口的子类型，该接口关系也由子类继承。抽象类可以暂不提\n供全部方法实现。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "reference": "资料/review-51-100.html#q79",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：79. （1）是；（2）是；（3）是"
  },
  {
    "id": "review-80",
    "source": "100道复习题",
    "number": "80",
    "kind": "选择题",
    "question": "80. [单选] 关于接口与抽象类，下列说法正确的是（ ）。\n A. 接口可以有构造器，抽象类不能有构造器\n B. 一个类可以继承多个抽象类\n C. 接口强调能力，抽象类强调“是什么”\n D. 抽象类中不能有普通方法",
    "answer": "C",
    "explanation": "80. C\n接口主要表达可具备的能力；抽象类适合表达共同本质并共享\n状态、构造及部分实现。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "80. [单选] 关于接口与抽象类，下列说法正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "接口可以有构造器，抽象类不能有构造器"
      },
      {
        "value": "B",
        "text": "一个类可以继承多个抽象类"
      },
      {
        "value": "C",
        "text": "接口强调能力，抽象类强调“是什么”"
      },
      {
        "value": "D",
        "text": "抽象类中不能有普通方法"
      }
    ],
    "reference": "资料/review-51-100.html#q80",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：80. C"
  },
  {
    "id": "review-81",
    "source": "100道复习题",
    "number": "81",
    "kind": "选择题",
    "question": "81. [单选] 下列场景中，更适合使用接口的是（ ）。\n A. 需要共享实例字段和构造器\n B. 需要让多个不相关的类具备同一种能力\n C. 需要严格单继承的类层次\n D. 需要定义 protected 成员",
    "answer": "B",
    "explanation": "81. B\n互不相关的类可通过同一接口提供统一能力，而无需共享同一\n直接父类。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "81. [单选] 下列场景中，更适合使用接口的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "需要共享实例字段和构造器"
      },
      {
        "value": "B",
        "text": "需要让多个不相关的类具备同一种能力"
      },
      {
        "value": "C",
        "text": "需要严格单继承的类层次"
      },
      {
        "value": "D",
        "text": "需要定义 protected 成员"
      }
    ],
    "reference": "资料/review-51-100.html#q81",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：81. B"
  },
  {
    "id": "review-82",
    "source": "100道复习题",
    "number": "82",
    "kind": "选择题",
    "question": "82. [单选] 下列关于接口和抽象类相同点的说法，正确的是\n（ ）。\n A. 都可以直接实例化\n B. 都只能包含抽象方法\n C. 都是一种类型，且都不能直接实例化\n D. 都只能被一个类继承或实现",
    "answer": "C",
    "explanation": "82. C\n接口和抽象类都是引用类型，均不能直接实例化，但可声明相\n应类型的引用。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "82. [单选] 下列关于接口和抽象类相同点的说法，正确的是\n（ ）。",
    "options": [
      {
        "value": "A",
        "text": "都可以直接实例化"
      },
      {
        "value": "B",
        "text": "都只能包含抽象方法"
      },
      {
        "value": "C",
        "text": "都是一种类型，且都不能直接实例化"
      },
      {
        "value": "D",
        "text": "都只能被一个类继承或实现"
      }
    ],
    "reference": "资料/review-51-100.html#q82",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：82. C"
  },
  {
    "id": "review-83",
    "source": "100道复习题",
    "number": "83",
    "kind": "选择题",
    "question": "83. [单选] 若类 C 实现接口 I，则下列写法正确的是（ ）。\n A. I i = new C();\n B. C c = new I();\n C. I i = new I();\n D. C c = (C) new I();",
    "answer": "A",
    "explanation": "83. A\n实现类对象可赋给接口引用。接口不能通过 new I() 直接实例\n化，强制转换也无法使其合法。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "83. [单选] 若类 C 实现接口 I，则下列写法正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "I i = new C();"
      },
      {
        "value": "B",
        "text": "C c = new I();"
      },
      {
        "value": "C",
        "text": "I i = new I();"
      },
      {
        "value": "D",
        "text": "C c = (C) new I();"
      }
    ],
    "reference": "资料/review-51-100.html#q83",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：83. A"
  },
  {
    "id": "review-84",
    "source": "100道复习题",
    "number": "84",
    "kind": "选择题",
    "question": "84. [单选] 关于接口与类的关系，下列说法正确的是（ ）。\n A. 一个类只能实现一个接口\n B. 一个接口只能被一个类实现\n C. 一个类可以实现多个接口，一个接口也可被多个类实现\n D. 接口可以继承类",
    "answer": "C",
    "explanation": "84. C\n类可实现多个接口；同一接口可由多个不同类实现。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "84. [单选] 关于接口与类的关系，下列说法正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "一个类只能实现一个接口"
      },
      {
        "value": "B",
        "text": "一个接口只能被一个类实现"
      },
      {
        "value": "C",
        "text": "一个类可以实现多个接口，一个接口也可被多个类实现"
      },
      {
        "value": "D",
        "text": "接口可以继承类"
      }
    ],
    "reference": "资料/review-51-100.html#q84",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：84. C"
  },
  {
    "id": "review-85",
    "source": "100道复习题",
    "number": "85",
    "kind": "选择题",
    "question": "85. [单选] 通过接口类型的引用变量调用方法时，下列说法\n正确的是（ ）。\n A. 可以调用实现类中所有新增方法\n B. 只能调用接口中声明的方法以及 Object 类的方法\n C. 只能调用接口中的常量\n D. 不能调用任何方法",
    "answer": "B",
    "explanation": "85. B（入门意图）\n接口引用可调用接口中可访问的实例方法，也可调用 Object\n的 public 实例方法；不能由此直接调用实现类独有方法、接口\n私有方法或静态方法。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "85. [单选] 通过接口类型的引用变量调用方法时，下列说法\n正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "可以调用实现类中所有新增方法"
      },
      {
        "value": "B",
        "text": "只能调用接口中声明的方法以及 Object 类的方法"
      },
      {
        "value": "C",
        "text": "只能调用接口中的常量"
      },
      {
        "value": "D",
        "text": "不能调用任何方法"
      }
    ],
    "reference": "资料/review-51-100.html#q85",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：85. B（入门意图）"
  },
  {
    "id": "review-86",
    "source": "100道复习题",
    "number": "86",
    "kind": "选择题",
    "question": "86. [单选] 下列代码中，若 Z 实现接口 I，且 Z 是 C 的子\n类，则合法的是（ ）。\n A. Z z = new I();\n B. C c = new Z();\n C. I i = new C();\n D. C c = new I();",
    "answer": "",
    "explanation": "86. B\nZ 是 C 的子类，所以 new Z() 可向上赋给 C 引用。仅知 Z 实\n现 I，不能推出父类 C 也实现 I；new I() 不合法。\n\n第 7 章 异常处理",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "86. [单选] 下列代码中，若 Z 实现接口 I，且 Z 是 C 的子\n类，则合法的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Z z = new I();"
      },
      {
        "value": "B",
        "text": "C c = new Z();"
      },
      {
        "value": "C",
        "text": "I i = new C();"
      },
      {
        "value": "D",
        "text": "C c = new I();"
      }
    ],
    "reference": "资料/review-51-100.html#q86",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：86. B",
    "dispute": "文件答案为 B。题设保证 Z 可向上转成 C，但若父类 C 也实现 I 且可实例化，C 选项也可能成立；必须补充“仅凭题设能确定”才排除这种情形。"
  },
  {
    "id": "review-87",
    "source": "100道复习题",
    "number": "87",
    "kind": "选择题",
    "question": "87. [单选] 整数除法中，如果除数为 0，则将导致的异常是\n（ ）。\n A. IOException\n B. ArrayIndexOutOfBoundsException\n C. ArithmeticException\n D. NullPointerException",
    "answer": "C",
    "explanation": "87. C\n运行时整数除数为 0 会抛出 ArithmeticException；浮点除以\n0 的规则不同。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "87. [单选] 整数除法中，如果除数为 0，则将导致的异常是\n（ ）。",
    "options": [
      {
        "value": "A",
        "text": "IOException"
      },
      {
        "value": "B",
        "text": "ArrayIndexOutOfBoundsException"
      },
      {
        "value": "C",
        "text": "ArithmeticException"
      },
      {
        "value": "D",
        "text": "NullPointerException"
      }
    ],
    "reference": "资料/review-51-100.html#q87",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：87. C"
  },
  {
    "id": "review-88",
    "source": "100道复习题",
    "number": "88",
    "kind": "选择题",
    "question": "88. [单选] 在编写异常处理的 Java 程序中，每个 catch 语\n句块都应该与（ ）语句块对应，使得用该语句块来启动\nJava 的异常处理机制。\n A. if-else\n B. switch\n C. try\n D. throw",
    "answer": "C",
    "explanation": "88. C\ncatch 与 try 关联，按异常类型匹配并处理 try 块中传播出的异\n常。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "88. [单选] 在编写异常处理的 Java 程序中，每个 catch 语\n句块都应该与（ ）语句块对应，使得用该语句块来启动\nJava 的异常处理机制。",
    "options": [
      {
        "value": "A",
        "text": "if-else"
      },
      {
        "value": "B",
        "text": "switch"
      },
      {
        "value": "C",
        "text": "try"
      },
      {
        "value": "D",
        "text": "throw"
      }
    ],
    "reference": "资料/review-51-100.html#q88",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：88. C"
  },
  {
    "id": "review-89",
    "source": "100道复习题",
    "number": "89",
    "kind": "判断题",
    "question": "89. [判断] Java 中一个方法只能抛出一种异常。\n A. 对\n B. 错",
    "answer": "B",
    "explanation": "89. B（错）\n同一方法可以声明多种异常，并在不同执行路径抛出不同异\n常。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "89. [判断] Java 中一个方法只能抛出一种异常。",
    "options": [
      {
        "value": "A",
        "text": "对"
      },
      {
        "value": "B",
        "text": "错"
      }
    ],
    "reference": "资料/review-51-100.html#q89",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：89. B（错）"
  },
  {
    "id": "review-90",
    "source": "100道复习题",
    "number": "90",
    "kind": "判断题",
    "question": "90. [判断] 要建立自己的异常类，只能从 Exception 中继\n承出来。\n A. 对\n B. 错",
    "answer": "B",
    "explanation": "90. B（错）\n自定义可抛出类型可继承 Throwable 的适当子类，如\nException、RuntimeException，也可直接继承 Throwable；\n通常业务异常选前两者。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "90. [判断] 要建立自己的异常类，只能从 Exception 中继\n承出来。",
    "options": [
      {
        "value": "A",
        "text": "对"
      },
      {
        "value": "B",
        "text": "错"
      }
    ],
    "reference": "资料/review-51-100.html#q90",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：90. B（错）"
  },
  {
    "id": "review-91",
    "source": "100道复习题",
    "number": "91",
    "kind": "选择题",
    "question": "91. [单选] 以下代码的运行结果是什么？\n\n Integer n = null;\n if (n == 0) {\n     System.out.println(\"zero\");\n } else {\n     System.out.println(\"other\");\n }\n A. 输出 zero\n B. 输出 other\n C. 抛出 NullPointerException\n D. 编译失败",
    "answer": "C",
    "explanation": "91. C\nn==0 触发 Integer 自动拆箱；对 null 拆箱抛出\nNullPointerException，尚未进入任何分支。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "91. [单选] 以下代码的运行结果是什么？\n\n Integer n = null;\n if (n == 0) {\n     System.out.println(\"zero\");\n } else {\n     System.out.println(\"other\");\n }",
    "options": [
      {
        "value": "A",
        "text": "输出 zero"
      },
      {
        "value": "B",
        "text": "输出 other"
      },
      {
        "value": "C",
        "text": "抛出 NullPointerException"
      },
      {
        "value": "D",
        "text": "编译失败"
      }
    ],
    "reference": "资料/review-51-100.html#q91",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：91. C"
  },
  {
    "id": "review-92",
    "source": "100道复习题",
    "number": "92",
    "kind": "选择题",
    "question": "92. [单选] 以下程序的输出是什么？\n\n public class Test {\n     static int test() {\n         try {\n             return 1;\n         } finally {\n             return 2;\n         }\n     }\n     public static void main(String[] args) {\n         System.out.println(test());\n     }\n }\n A. 1\n B. 先输出 1，再输出 2\n C. 编译失败\n D. 2",
    "answer": "D",
    "explanation": "92. D\nfinally 正常进入后执行 return 2，替换 try 中尚未完成的\nreturn 1，因此输出 2。\n\n第 8 章 字符串与日期时间",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "92. [单选] 以下程序的输出是什么？\n\n public class Test {\n     static int test() {\n         try {\n             return 1;\n         } finally {\n             return 2;\n         }\n     }\n     public static void main(String[] args) {\n         System.out.println(test());\n     }\n }",
    "options": [
      {
        "value": "A",
        "text": "1"
      },
      {
        "value": "B",
        "text": "先输出 1，再输出 2"
      },
      {
        "value": "C",
        "text": "编译失败"
      },
      {
        "value": "D",
        "text": "2"
      }
    ],
    "reference": "资料/review-51-100.html#q92",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：92. D"
  },
  {
    "id": "review-93",
    "source": "100道复习题",
    "number": "93",
    "kind": "选择题",
    "question": "93. [单选] 以下代码的输出是什么？\n\n String s = \"java\";\n s.toUpperCase();\n String t = s.toUpperCase();\n System.out.println(s);\n System.out.println(t);\n A. 依次为 JAVA、JAVA\n B. 依次为 java、JAVA\n C. 依次为 java、java\n D. 编译失败",
    "answer": "B",
    "explanation": "93. B\nString 不可变；toUpperCase() 返回转换后的字符串，并不会\n修改 s 所指向字符串的内容。只有把返回值接收下来（如 t），\n才能使用转换结果。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "93. [单选] 以下代码的输出是什么？\n\n String s = \"java\";\n s.toUpperCase();\n String t = s.toUpperCase();\n System.out.println(s);\n System.out.println(t);",
    "options": [
      {
        "value": "A",
        "text": "依次为 JAVA、JAVA"
      },
      {
        "value": "B",
        "text": "依次为 java、JAVA"
      },
      {
        "value": "C",
        "text": "依次为 java、java"
      },
      {
        "value": "D",
        "text": "编译失败"
      }
    ],
    "reference": "资料/review-51-100.html#q93",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：93. B"
  },
  {
    "id": "review-94",
    "source": "100道复习题",
    "number": "94",
    "kind": "选择题",
    "question": "94. [单选] 以下代码的输出是什么？\n\n String s = \"Java21\";\n System.out.println(s.substring(1, 4));\n A. Java\n B. av\n C. ava\n D. 抛出下标越界异常",
    "answer": "C",
    "explanation": "94. C\nsubstring(begin, end) 的范围包含 begin、不包含 end，下标\n从 0 开始。\"Java21\" 中下标 1、2、3 对应 a、v、a，因此得\n到 ava。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "94. [单选] 以下代码的输出是什么？\n\n String s = \"Java21\";\n System.out.println(s.substring(1, 4));",
    "options": [
      {
        "value": "A",
        "text": "Java"
      },
      {
        "value": "B",
        "text": "av"
      },
      {
        "value": "C",
        "text": "ava"
      },
      {
        "value": "D",
        "text": "抛出下标越界异常"
      }
    ],
    "reference": "资料/review-51-100.html#q94",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：94. C"
  },
  {
    "id": "review-95",
    "source": "100道复习题",
    "number": "95",
    "kind": "选择题",
    "question": "95. [单选] 以下代码的输出是什么？\n\n StringBuilder sb = new StringBuilder(\"A\");\n sb.append(\"B\").append(2);\n System.out.println(sb.toString());\n A. AB2\n B. A2\n C. AB\n D. 编译失败：append 不能链式调用",
    "answer": "A",
    "explanation": "95. A\nStringBuilder 是可变字符序列，append 会修改自身并返回同\n一构建器，所以可以链式调用。两次追加后内容为 AB2，\ntoString() 将当前内容转换为 String。单线程循环中大量拼接\n通常适合使用 StringBuilder。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "95. [单选] 以下代码的输出是什么？\n\n StringBuilder sb = new StringBuilder(\"A\");\n sb.append(\"B\").append(2);\n System.out.println(sb.toString());",
    "options": [
      {
        "value": "A",
        "text": "AB2"
      },
      {
        "value": "B",
        "text": "A2"
      },
      {
        "value": "C",
        "text": "AB"
      },
      {
        "value": "D",
        "text": "编译失败：append 不能链式调用"
      }
    ],
    "reference": "资料/review-51-100.html#q95",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：95. A"
  },
  {
    "id": "review-96",
    "source": "100道复习题",
    "number": "96",
    "kind": "选择题",
    "question": "96. [单选] 关于 java.time 的核心日期时间类型，下列说法\n正确的是（ ）。\n A. LocalDate 只保存时分秒，不保存日期\n B. LocalTime 保存日期和时间\n C. LocalDateTime 必须显式包含时区才能创建\n D. LocalDate 表示日期，LocalTime 表示时间，\n LocalDateTime 表示日期与时间，三者均不可变",
    "answer": "D",
    "explanation": "96. D\nLocalDate 表示日期，LocalTime 表示不含日期的时间，\nLocalDateTime 将两者组合。它们都是不可变类型，不包含时\n区；加减日期或时间等操作返回结果对象，不能当作原地修\n改。\n\n第 9 章 线程与并发",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "96. [单选] 关于 java.time 的核心日期时间类型，下列说法\n正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "LocalDate 只保存时分秒，不保存日期"
      },
      {
        "value": "B",
        "text": "LocalTime 保存日期和时间"
      },
      {
        "value": "C",
        "text": "LocalDateTime 必须显式包含时区才能创建"
      },
      {
        "value": "D",
        "text": "LocalDate 表示日期，LocalTime 表示时间，\n LocalDateTime 表示日期与时间，三者均不可变"
      }
    ],
    "reference": "资料/review-51-100.html#q96",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：96. D"
  },
  {
    "id": "review-97",
    "source": "100道复习题",
    "number": "97",
    "kind": "选择题",
    "question": "97. [单选] 以下程序的输出是什么？\n\n public class Test {\n     public static void main(String[] args)\n             throws InterruptedException {\n         Runnable task = () -> System.out.println(\n             Thread.currentThread().getName());\n         Thread t = new Thread(task, \"worker\");\n         t.run();\n         t.start();\n         t.join();\n     }\n }\n A. 依次为 main、main\n B. 依次为 worker、worker\n C. 依次为 main、worker\n D. 输出顺序无法确定",
    "answer": "C",
    "explanation": "97. C\nt.run() 只是当前 main 线程中的普通方法调用，因此第一次输\n出 main。t.start() 才启动新的 worker 线程执行任务，因此第\n二次输出 worker；随后 join() 等待它结束。此处两次输出的先\n后顺序确定。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "97. [单选] 以下程序的输出是什么？\n\n public class Test {\n     public static void main(String[] args)\n             throws InterruptedException {\n         Runnable task = () -> System.out.println(\n             Thread.currentThread().getName());\n         Thread t = new Thread(task, \"worker\");\n         t.run();\n         t.start();\n         t.join();\n     }\n }",
    "options": [
      {
        "value": "A",
        "text": "依次为 main、main"
      },
      {
        "value": "B",
        "text": "依次为 worker、worker"
      },
      {
        "value": "C",
        "text": "依次为 main、worker"
      },
      {
        "value": "D",
        "text": "输出顺序无法确定"
      }
    ],
    "reference": "资料/review-51-100.html#q97",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：97. C"
  },
  {
    "id": "review-98",
    "source": "100道复习题",
    "number": "98",
    "kind": "选择题",
    "question": "98. [单选] 一个类已经继承 Base，还想定义可供线程执行\n的任务，较合适的声明是（ ）。\n A. class Task extends Base, Thread {}\n B. class Task extends Base implements Runnable { public\n void run() {} }\n C. class Task implements Thread { public void run() {} }\n D. class Task extends Runnable { public void run() {} }",
    "answer": "B",
    "explanation": "98. B\nJava 类只能继承一个直接父类，但可实现接口。实现\nRunnable 不占用类的继承名额，可用 new Thread(new Task\n()).start() 运行任务。Runnable 描述任务，Thread 提供线程\n执行机制；run() 的实现必须为 public。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "98. [单选] 一个类已经继承 Base，还想定义可供线程执行\n的任务，较合适的声明是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "class Task extends Base, Thread {}"
      },
      {
        "value": "B",
        "text": "class Task extends Base implements Runnable { public\n void run() {} }"
      },
      {
        "value": "C",
        "text": "class Task implements Thread { public void run() {} }"
      },
      {
        "value": "D",
        "text": "class Task extends Runnable { public void run() {} }"
      }
    ],
    "reference": "资料/review-51-100.html#q98",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：98. B"
  },
  {
    "id": "review-99",
    "source": "100道复习题",
    "number": "99",
    "kind": "选择题",
    "question": "99. [单选] 关于 Thread.sleep(...) 和 t.join()，下列说法正\n确的是（ ）。\n A. sleep 会暂停当前线程且不会释放已持有的监视器锁；无超\n时的 join 在正常返回时表示目标线程已结束\n B. sleep 会释放所有锁，join 只暂停目标线程\n C. sleep 会永久终止当前线程，join 会重新启动目标线程\n D. 两者都不会抛出 InterruptedException",
    "answer": "A",
    "explanation": "99. A\nsleep 暂停的是调用它的当前线程，不释放该线程已持有的监\n视器锁。t.join() 让调用者等待 t 结束；这里指无超时、未被中\n断而正常返回的情况。sleep 和 join 均可能抛出\nInterruptedException，需要处理或声明。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "99. [单选] 关于 Thread.sleep(...) 和 t.join()，下列说法正\n确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "sleep 会暂停当前线程且不会释放已持有的监视器锁；无超\n时的 join 在正常返回时表示目标线程已结束"
      },
      {
        "value": "B",
        "text": "sleep 会释放所有锁，join 只暂停目标线程"
      },
      {
        "value": "C",
        "text": "sleep 会永久终止当前线程，join 会重新启动目标线程"
      },
      {
        "value": "D",
        "text": "两者都不会抛出 InterruptedException"
      }
    ],
    "reference": "资料/review-51-100.html#q99",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：99. A"
  },
  {
    "id": "review-100",
    "source": "100道复习题",
    "number": "100",
    "kind": "选择题",
    "question": "100. [单选] 两个线程并发更新同一个共享计数器。其他线\n程也可能访问该计数器时，关于 synchronized 的说法正确\n的是（ ）。\n A. 只要各自使用任意不同的锁，就能保证同一个 count++ 互\n斥\n B. count++ 是一条 Java 语句，因此天然是原子操作\n C. synchronized 只保证可见性，不提供互斥\n D. 相关访问应使用同一把锁保护整个读改写过程；同一时刻仅\n一个线程能持有这把锁",
    "answer": "D",
    "explanation": "100. D\ncount++ 包括读取、加一、写回，整体不是天然原子操作。对\n共享计数器的相关访问使用同一把锁，并覆盖完整操作，才能\n避免丢失更新。synchronized 提供互斥，也提供相应的可见性\n保证；锁不同的同步块不能彼此互斥。",
    "origin": "原资料参考答案，尚未逐题独立复核",
    "stem": "100. [单选] 两个线程并发更新同一个共享计数器。其他线\n程也可能访问该计数器时，关于 synchronized 的说法正确\n的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "只要各自使用任意不同的锁，就能保证同一个 count++ 互\n斥"
      },
      {
        "value": "B",
        "text": "count++ 是一条 Java 语句，因此天然是原子操作"
      },
      {
        "value": "C",
        "text": "synchronized 只保证可见性，不提供互斥"
      },
      {
        "value": "D",
        "text": "相关访问应使用同一把锁保护整个读改写过程；同一时刻仅\n一个线程能持有这把锁"
      }
    ],
    "reference": "资料/review-51-100.html#q100",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：100. D"
  },
  {
    "id": "exam-1-1-1",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "1",
    "kind": "选择题",
    "question": "1. 在 Java 中，定义局部变量时可以使用的修饰符是（ ）。\n\n    A. final\n    B. abstract\n   C. public\n   D. void",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "【措辞补充】四个选项中 final 是正确选择；局部变量的 VariableModifier 还允许注解，所以“唯一允许的修饰符是 final”不应理解为排除了注解。\n\n原资料解析：\nA\n 解析： 局部变量（及方法形参）唯一允许使用的修饰符是 final ，表示赋值后\n 不可再修改。public 、abstract 不能修饰局部变量，void 是返回类型而非\n\n 修饰符。\n\n 局部变量是指在方法、构造方法、代码块内部的变量，类中的变量为成员变量或\n\n 叫实例变量。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "1. 在 Java 中，定义局部变量时可以使用的修饰符是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "final"
      },
      {
        "value": "B",
        "text": "abstract"
      },
      {
        "value": "C",
        "text": "public"
      },
      {
        "value": "D",
        "text": "void"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-1-2",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "2",
    "kind": "选择题",
    "question": "2. 异常类必定是下面哪个类的子类（ ）。\n\n    A. System\n    B. Error\n   C. RuntimeException\n   D. Throwable",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： Java 异常继承体系的根类是 java.lang.Throwable ，其下分为 Error\n 和 Exception 两大分支，所有异常类都是 Throwable 的子类。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "2. 异常类必定是下面哪个类的子类（ ）。",
    "options": [
      {
        "value": "A",
        "text": "System"
      },
      {
        "value": "B",
        "text": "Error"
      },
      {
        "value": "C",
        "text": "RuntimeException"
      },
      {
        "value": "D",
        "text": "Throwable"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-1-3",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "3",
    "kind": "选择题",
    "question": "3. 以下哪个类所创建的对象是线程（ ）。\n\n    A. Object\n    B. Runnable 接口实现类\n   C. Thread 子类\n   D. 任何类",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： Java 中只有 Thread 类及其子类创建的对象才是线程对象；Runnable\n 实现类的实例只是线程要执行的任务体，仍需传入 Thread 构造器才能成为线\n\n 程。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "3. 以下哪个类所创建的对象是线程（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Object"
      },
      {
        "value": "B",
        "text": "Runnable 接口实现类"
      },
      {
        "value": "C",
        "text": "Thread 子类"
      },
      {
        "value": "D",
        "text": "任何类"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-1-4",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "4",
    "kind": "选择题",
    "question": "4. 表达式 (null instanceof Class) 的取值为（ ）。\n\n    A. true\n    B. false\n   C. null\n   D. 不能肯定",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 根据 Java 语言规范，无论右操作数是什么合法的引用类型，当左操作数\n 为 null 时，instanceof 表达式的结果恒为 false 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "4. 表达式 (null instanceof Class) 的取值为（ ）。",
    "options": [
      {
        "value": "A",
        "text": "true"
      },
      {
        "value": "B",
        "text": "false"
      },
      {
        "value": "C",
        "text": "null"
      },
      {
        "value": "D",
        "text": "不能肯定"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-1-5",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "5",
    "kind": "选择题",
    "question": "5. Object 类在哪个包中（ ）。\n\n    A. java.lang\n    B. java.util\n   C. java.awt\n   D. javax.swing",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： Object 、String 、System 、Thread 、Runnable 等核心类均位于\n  java.lang 包中，该包由编译器自动导入。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "5. Object 类在哪个包中（ ）。",
    "options": [
      {
        "value": "A",
        "text": "java.lang"
      },
      {
        "value": "B",
        "text": "java.util"
      },
      {
        "value": "C",
        "text": "java.awt"
      },
      {
        "value": "D",
        "text": "javax.swing"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-1-6",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "6",
    "kind": "选择题",
    "question": "6. 执行以下程序，第二行的输出结果是（ ）。\n\n  class Q1 {\n      {\n          System.out.println(\"init\");\n      }\n      public static void main(String[] args) {\n          new Q1();\n      }\n      static {\n          System.out.println(\"static init\");\n      }\n  }\n\n    A. Q1\n    B. static\n   C. init\n   D. static init",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： 程序启动加载并初始化 Q1 类时，先执行 static 静态初始化块，第一\n 行输出 static init ；进入 main 执行 new Q1() 时，再执行实例初始化块，\n 第二行输出 init 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "6. 执行以下程序，第二行的输出结果是（ ）。\n\n  class Q1 {\n      {\n          System.out.println(\"init\");\n      }\n      public static void main(String[] args) {\n          new Q1();\n      }\n      static {\n          System.out.println(\"static init\");\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "Q1"
      },
      {
        "value": "B",
        "text": "static"
      },
      {
        "value": "C",
        "text": "init"
      },
      {
        "value": "D",
        "text": "static init"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-1-7",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "7",
    "kind": "选择题",
    "question": "7. 对应于 boolean 的包装类是（ ）。\n\n    A. Integer\n\n    B. Boolean\n   C. Long\n   D. Float",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 基本类型 boolean 对应的包装类是 java.lang.Boolean ；其余选项分\n 别对应 int 、long 、float 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "7. 对应于 boolean 的包装类是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Integer"
      },
      {
        "value": "B",
        "text": "Boolean"
      },
      {
        "value": "C",
        "text": "Long"
      },
      {
        "value": "D",
        "text": "Float"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-1-8",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "8",
    "kind": "选择题",
    "question": "8. 若要在自定义的类中改写 Object 类中的 toString() 方法，则返回类型可以\n是（ ）。\n\n    A. String\n    B. Object\n   C. String[]\n   D. 任意合法类型",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： Object.toString() 的返回类型为 String 。方法重写要求返回类型相\n 同或为其协变子类型，而 String 是 final 类没有子类，因此只能返回\n  String 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "8. 若要在自定义的类中改写 Object 类中的 toString() 方法，则返回类型可以\n是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "String"
      },
      {
        "value": "B",
        "text": "Object"
      },
      {
        "value": "C",
        "text": "String[]"
      },
      {
        "value": "D",
        "text": "任意合法类型"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-1-9",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "9",
    "kind": "选择题",
    "question": "9. Java 程序设计中“方法名复用”体现了面向对象的哪一特性（ ）。\n\n    A. 封装性\n    B. 继承性\n   C. 多态性\n   D. 抽象性",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： “方法名复用”（方法重载，Overloading）允许同一类中用相同方法名处理\n 不同参数列表的调用，属于编译时多态性。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "9. Java 程序设计中“方法名复用”体现了面向对象的哪一特性（ ）。",
    "options": [
      {
        "value": "A",
        "text": "封装性"
      },
      {
        "value": "B",
        "text": "继承性"
      },
      {
        "value": "C",
        "text": "多态性"
      },
      {
        "value": "D",
        "text": "抽象性"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-1-10",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "10",
    "kind": "选择题",
    "question": "10. 以上 Java 代码运行的结果是（ ）。\n\n  class Test {\n      public static void main(String[] args) {\n          int w = 0;\n          for (int x = 0; x < 5; x++) {\n              inner:\n              for (int y = 0; y < 100; y++) {\n                  if (x == 3)\n                      continue inner;\n                  w++;\n              }\n          }\n          System.out.println(\"w=\" + w);\n      }\n  }\n\n    A. w=100\n    B. w=200\n   C. w=300\n   D. w=400",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： 外层循环 x 取值 0, 1, 2, 3, 4 共 5 次。当 x == 3 时，内层每次循\n 环都会执行 continue inner; 跳过 w++ ；其余 4 次（x = 0, 1, 2, 4 ）内层\n 各执行 w++ 共 100 次，故 w = 4 * 100 = 400 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "10. 以上 Java 代码运行的结果是（ ）。\n\n  class Test {\n      public static void main(String[] args) {\n          int w = 0;\n          for (int x = 0; x < 5; x++) {\n              inner:\n              for (int y = 0; y < 100; y++) {\n                  if (x == 3)\n                      continue inner;\n                  w++;\n              }\n          }\n          System.out.println(\"w=\" + w);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "w=100"
      },
      {
        "value": "B",
        "text": "w=200"
      },
      {
        "value": "C",
        "text": "w=300"
      },
      {
        "value": "D",
        "text": "w=400"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-1-11",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "11",
    "kind": "选择题",
    "question": "11. 目前，Java 语言为哪家公司所拥有（ ）。\n\n    A. Microsoft 公司\n    B. Sun 公司\n   C. Oracle 公司\n   D. Google 公司",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： Java 最初由 Sun Microsystems 公司推出，2010 年 Oracle 公司收购 Sun\n 后，Java 归属 Oracle 公司所有。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "11. 目前，Java 语言为哪家公司所拥有（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Microsoft 公司"
      },
      {
        "value": "B",
        "text": "Sun 公司"
      },
      {
        "value": "C",
        "text": "Oracle 公司"
      },
      {
        "value": "D",
        "text": "Google 公司"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-1-12",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "12",
    "kind": "选择题",
    "question": "12. Java 内部的符号编码是（ ）。\n\n    A. ASCII 码\n    B. 扩展 ASCII 码\n   C. 双字节码\n   D. Unicode 码",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： Java 内部字符统一采用 Unicode 编码（char 类型采用 16 位 UTF-16 编\n 码单元）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "12. Java 内部的符号编码是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "ASCII 码"
      },
      {
        "value": "B",
        "text": "扩展 ASCII 码"
      },
      {
        "value": "C",
        "text": "双字节码"
      },
      {
        "value": "D",
        "text": "Unicode 码"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-1-13",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "13",
    "kind": "选择题",
    "question": "13. 类 Worker 是类 Person 的子类，Worker 的构造器中有一句 super(1); ，\n该语句（ ）。\n\n    A. 调用类 Worker 中定义的 super() 方法\n    B. 调用类 Person 中定义的 super() 方法\n   C. 调用类 Person 的构造器\n   D. 语法错误",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： 在子类构造器的第一条语句中，super(实参列表) 用于显式调用直接父类\n （Person ）对应的带参构造器。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "13. 类 Worker 是类 Person 的子类，Worker 的构造器中有一句 super(1); ，\n该语句（ ）。",
    "options": [
      {
        "value": "A",
        "text": "调用类 Worker 中定义的 super() 方法"
      },
      {
        "value": "B",
        "text": "调用类 Person 中定义的 super() 方法"
      },
      {
        "value": "C",
        "text": "调用类 Person 的构造器"
      },
      {
        "value": "D",
        "text": "语法错误"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-1-14",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "14",
    "kind": "选择题",
    "question": "14. 对于以下 Java 代码，运行主类得到的输出结果是（ ）。\n\n  class SuperClass {\n      int x;\n      void method0() { method1(); }\n      void method1() { x = 11; }\n  }\n  class SubClass extends SuperClass {\n      int x;\n      void method1() { x = 2; }\n      public static void main(String[] args) {\n          SubClass rSub = new SubClass();\n          SuperClass rSuper = rSub;\n          rSub.method0();\n          System.out.println(rSuper.x + \",\" + rSub.x);\n\n      }\n  }\n\n    A. 0,2\n    B. 11,2\n   C. 11,0\n   D. 2,11",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： SubClass 隐藏了父类的成员变量 x ，并重写了 method1() 。调用\n  rSub.method0() 时，父类 method0() 内部的 method1() 发生动态绑定，实\n 际执行子类 SubClass.method1() ，将子类的 x 设为 2 ，而父类的 x 保持默\n 认值 0 。成员变量访问看引用声明类型：rSuper.x 为 0 ，rSub.x 为 2 ，输\n 出 0,2 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "14. 对于以下 Java 代码，运行主类得到的输出结果是（ ）。\n\n  class SuperClass {\n      int x;\n      void method0() { method1(); }\n      void method1() { x = 11; }\n  }\n  class SubClass extends SuperClass {\n      int x;\n      void method1() { x = 2; }\n      public static void main(String[] args) {\n          SubClass rSub = new SubClass();\n          SuperClass rSuper = rSub;\n          rSub.method0();\n          System.out.println(rSuper.x + \",\" + rSub.x);\n\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "0,2"
      },
      {
        "value": "B",
        "text": "11,2"
      },
      {
        "value": "C",
        "text": "11,0"
      },
      {
        "value": "D",
        "text": "2,11"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-1-15",
    "source": "历年题库 1.1 2013   12    年  月试卷（15 题）",
    "number": "15",
    "kind": "选择题",
    "question": "15. 运行该主类得到的结果是（ ）。\n\n  class Test {\n      double x;\n      public static void main(String[] args) {\n          System.out.println(x + 2);\n      }\n  }\n\n    A. 2\n    B. 该程序有错误，无法正确编译\n   C. 0\n   D. 2.0",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： x 是非静态实例变量，而 main 是 static 静态方法，静态上下文中不\n 能直接访问非静态成员变量，因此编译报错。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "15. 运行该主类得到的结果是（ ）。\n\n  class Test {\n      double x;\n      public static void main(String[] args) {\n          System.out.println(x + 2);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "2"
      },
      {
        "value": "B",
        "text": "该程序有错误，无法正确编译"
      },
      {
        "value": "C",
        "text": "0"
      },
      {
        "value": "D",
        "text": "2.0"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2013-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-2-1",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "1",
    "kind": "选择题",
    "question": "1. 在 Java 中，定义常量需要使用的修饰符是（ ）。\n\n    A. static\n    B. abstract\n   C. final\n   D. void",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： final 用于定义不可再次赋值的常量（类级命名常量通常配合 static\n  final 使用）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "1. 在 Java 中，定义常量需要使用的修饰符是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "static"
      },
      {
        "value": "B",
        "text": "abstract"
      },
      {
        "value": "C",
        "text": "final"
      },
      {
        "value": "D",
        "text": "void"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-2-2",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "2",
    "kind": "选择题",
    "question": "2. 为了使自定义异常类受检测，必须使其为下面哪个类的子类（ ）。\n\n    A. Exception\n    B. Object\n   C. RuntimeException\n   D. Error",
    "answer": "",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： 受检异常（Checked Exception）是 Exception 的子类但不是\n  RuntimeException 的子类；RuntimeException 和 Error 及其子类均属于非\n\n 受检异常。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "2. 为了使自定义异常类受检测，必须使其为下面哪个类的子类（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Exception"
      },
      {
        "value": "B",
        "text": "Object"
      },
      {
        "value": "C",
        "text": "RuntimeException"
      },
      {
        "value": "D",
        "text": "Error"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A",
    "dispute": "文件答案为 A。通常通过继承 Exception 而不进入 RuntimeException 分支来定义受检异常，但直接继承 Throwable 的类型也可能是受检异常，且 Exception 子类包括非受检的 RuntimeException 分支。“必须”不严谨。"
  },
  {
    "id": "exam-1-2-3",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "3",
    "kind": "选择题",
    "question": "3. 以下哪个类所创建的对象是线程（ ）。\n\n    A. Class 类\n    B. Runnable 接口实现类\n   C. Object 类\n   D. Thread 类",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： Thread 类（及其子类）创建的实例代表一个线程对象。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "3. 以下哪个类所创建的对象是线程（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Class 类"
      },
      {
        "value": "B",
        "text": "Runnable 接口实现类"
      },
      {
        "value": "C",
        "text": "Object 类"
      },
      {
        "value": "D",
        "text": "Thread 类"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-2-4",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "4",
    "kind": "选择题",
    "question": "4. 表达式 (\"hello\" instanceof Object) 的取值为（ ）。\n\n    A. null\n\n    B. false\n   C. 不能肯定\n   D. true",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： \"hello\" 是 String 对象，而 Object 是所有类的根父类，故表达式返\n 回 true 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "4. 表达式 (\"hello\" instanceof Object) 的取值为（ ）。",
    "options": [
      {
        "value": "A",
        "text": "null"
      },
      {
        "value": "B",
        "text": "false"
      },
      {
        "value": "C",
        "text": "不能肯定"
      },
      {
        "value": "D",
        "text": "true"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-2-5",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "5",
    "kind": "选择题",
    "question": "5. Runnable 接口在哪个包中（ ）。\n\n    A. java.io\n    B. java.util\n   C. java.awt\n   D. java.lang",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： java.lang.Runnable 位于核心包 java.lang 中。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "5. Runnable 接口在哪个包中（ ）。",
    "options": [
      {
        "value": "A",
        "text": "java.io"
      },
      {
        "value": "B",
        "text": "java.util"
      },
      {
        "value": "C",
        "text": "java.awt"
      },
      {
        "value": "D",
        "text": "java.lang"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-2-6",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "6",
    "kind": "选择题",
    "question": "6. 执行以下程序，输出结果是（ ）。\n\n  class Q1 {\n      {\n          System.out.println(\"init\");\n      }\n      static {\n          System.out.println(\"static init\");\n      }\n      public static void main(String[] args) {\n          new Q1();\n      }\n  }\n\n    A. static init  / static init\n    B. static init  / init\n   C. init  / init\n   D. init  / static init",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 类初始化先执行静态初始化块输出 static init ，随后 new Q1() 创建\n 实例执行非静态初始化块输出 init 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "6. 执行以下程序，输出结果是（ ）。\n\n  class Q1 {\n      {\n          System.out.println(\"init\");\n      }\n      static {\n          System.out.println(\"static init\");\n      }\n      public static void main(String[] args) {\n          new Q1();\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "static init  / static init"
      },
      {
        "value": "B",
        "text": "static init  / init"
      },
      {
        "value": "C",
        "text": "init  / init"
      },
      {
        "value": "D",
        "text": "init  / static init"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-2-7",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "7",
    "kind": "选择题",
    "question": "7. 对应于 float 的包装类是（ ）。\n\n    A. Integer\n    B. Boolean\n   C. Long\n   D. Float",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： float 对应的包装类为 java.lang.Float 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "7. 对应于 float 的包装类是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Integer"
      },
      {
        "value": "B",
        "text": "Boolean"
      },
      {
        "value": "C",
        "text": "Long"
      },
      {
        "value": "D",
        "text": "Float"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-2-8",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "8",
    "kind": "选择题",
    "question": "8. 若要在自定义的类中改写 Object 类中的 toString 方法，则访问控制可以是\n（ ）。\n\n    A. public\n    B. private\n   C. protected\n   D. package",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： Object.toString() 是 public 的。方法重写时访问权限不能比父类更\n 严格，因此只能是 public 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "8. 若要在自定义的类中改写 Object 类中的 toString 方法，则访问控制可以是\n（ ）。",
    "options": [
      {
        "value": "A",
        "text": "public"
      },
      {
        "value": "B",
        "text": "private"
      },
      {
        "value": "C",
        "text": "protected"
      },
      {
        "value": "D",
        "text": "package"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-2-9",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "9",
    "kind": "选择题",
    "question": "9. Java 程序设计中“隐藏信息”体现了面向对象的哪一特性（ ）。\n\n    A. 封装性\n    B. 继承性\n   C. 多态性\n   D. 抽象性",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： 将类的内部实现细节和私有数据隐藏起来，仅通过公有接口对外提供访\n 问，是封装性（Encapsulation）的核心思想。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "9. Java 程序设计中“隐藏信息”体现了面向对象的哪一特性（ ）。",
    "options": [
      {
        "value": "A",
        "text": "封装性"
      },
      {
        "value": "B",
        "text": "继承性"
      },
      {
        "value": "C",
        "text": "多态性"
      },
      {
        "value": "D",
        "text": "抽象性"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-2-10",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "10",
    "kind": "选择题",
    "question": "10. 以下 Java 代码运行的结果是（ ）。\n\n  public class Test {\n      public static void main(String[] args) {\n          int w = 0;\n          for (int x = 0; x < 5; x++) {\n              inner:\n              for (int y = 0; y < 100; y++) {\n                  if (y == 3)\n                      break inner;\n                  w++;\n              }\n          }\n          System.out.println(\"w=\" + w);\n      }\n  }\n\n    A. w=400\n    B. w=15\n   C. w=300\n   D. w=12",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 每次外层循环中，y 取 0, 1, 2 时 w++ 执行 3 次，当 y == 3 时\n  break inner; 跳出内层循环。外层共 5 轮，故 w = 5 * 3 = 15 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "10. 以下 Java 代码运行的结果是（ ）。\n\n  public class Test {\n      public static void main(String[] args) {\n          int w = 0;\n          for (int x = 0; x < 5; x++) {\n              inner:\n              for (int y = 0; y < 100; y++) {\n                  if (y == 3)\n                      break inner;\n                  w++;\n              }\n          }\n          System.out.println(\"w=\" + w);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "w=400"
      },
      {
        "value": "B",
        "text": "w=15"
      },
      {
        "value": "C",
        "text": "w=300"
      },
      {
        "value": "D",
        "text": "w=12"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-2-11",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "11",
    "kind": "选择题",
    "question": "11. （ ）表示 Java 标准版。\n\n    A. JavaME\n    B. JavaEE\n   C. JavaSE\n   D. Java Card",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： JavaSE （Java Standard Edition）为标准版，JavaEE 为企业版，\n  JavaME 为微型版。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "11. （ ）表示 Java 标准版。",
    "options": [
      {
        "value": "A",
        "text": "JavaME"
      },
      {
        "value": "B",
        "text": "JavaEE"
      },
      {
        "value": "C",
        "text": "JavaSE"
      },
      {
        "value": "D",
        "text": "Java Card"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-2-12",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "12",
    "kind": "选择题",
    "question": "12. Unicode 码的长度是（ ）。\n\n    A. 7 比特\n    B. 32 比特\n   C. 8 比特\n   D. 16 比特",
    "answer": "",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： 按 Java 教材口径与 char 类型定义，Java 内部的 Unicode 字符编码单\n 元长度为 16 比特（2 字节）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "12. Unicode 码的长度是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "7 比特"
      },
      {
        "value": "B",
        "text": "32 比特"
      },
      {
        "value": "C",
        "text": "8 比特"
      },
      {
        "value": "D",
        "text": "16 比特"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D",
    "dispute": "文件按教材口径选择 16 位或 2 字节；这是 Java char / UTF-16 码元的宽度，不能概括为 Unicode 字符或所有编码形式固定占 16 位。题干不够明确，因此不自动判分。"
  },
  {
    "id": "exam-1-2-13",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "13",
    "kind": "选择题",
    "question": "13. 为了使一个名为 MyClass 的自定义类在 mypack 命名包中，该源程序的第一\n行应该是（ ）。\n\n    A. package mypack;\n    B. import mypack;\n   C. package MyClass;\n   D. import MyClass;",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： 使用 package 包名; 声明类所属的包，且该语句必须位于源文件的第一\n\n 条非注释语句位置。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "13. 为了使一个名为 MyClass 的自定义类在 mypack 命名包中，该源程序的第一\n行应该是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "package mypack;"
      },
      {
        "value": "B",
        "text": "import mypack;"
      },
      {
        "value": "C",
        "text": "package MyClass;"
      },
      {
        "value": "D",
        "text": "import MyClass;"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-2-14",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "14",
    "kind": "选择题",
    "question": "14. 对于以下 Java 代码，运行主类得到的输出结果是（ ）。\n\n  class A {\n      public void f(int... x) {\n          String sum = \"\";\n          for (int i = 0; i < x.length; i++)\n              sum = sum + x[i];\n          System.out.println(sum);\n\n      }\n      public static void main(String[] args) {\n          A a = new A();\n          a.f(1, 2, 3, 4, 5);\n      }\n  }\n\n    A. 15\n    B. 12345\n   C. 0\n   D. 12",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： sum 是 String 类型，sum + x[i] 执行的是字符串拼接而非算术加\n 法，故依次拼接后输出 12345 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "14. 对于以下 Java 代码，运行主类得到的输出结果是（ ）。\n\n  class A {\n      public void f(int... x) {\n          String sum = \"\";\n          for (int i = 0; i < x.length; i++)\n              sum = sum + x[i];\n          System.out.println(sum);\n\n      }\n      public static void main(String[] args) {\n          A a = new A();\n          a.f(1, 2, 3, 4, 5);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "15"
      },
      {
        "value": "B",
        "text": "12345"
      },
      {
        "value": "C",
        "text": "0"
      },
      {
        "value": "D",
        "text": "12"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-2-15",
    "source": "历年题库 1.2 2015     年试卷（15 题）",
    "number": "15",
    "kind": "选择题",
    "question": "15. 编译并运行该主类得到的结果是（ ）。\n\n  public class Test {\n      public static void main(String[] args) {\n          final double x = 0;\n          System.out.println(x + 2);\n      }\n  }\n\n    A. 2\n    B. 2.0\n   C. 0\n   D. 该程序有错误，无法正确编译",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： final 修饰局部变量完全合法；x 为 double 型 0.0 ，与 int 型 2\n 相加时发生自动类型提升，结果为 double 型 2.0 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "15. 编译并运行该主类得到的结果是（ ）。\n\n  public class Test {\n      public static void main(String[] args) {\n          final double x = 0;\n          System.out.println(x + 2);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "2"
      },
      {
        "value": "B",
        "text": "2.0"
      },
      {
        "value": "C",
        "text": "0"
      },
      {
        "value": "D",
        "text": "该程序有错误，无法正确编译"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2015-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-3-1",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "1",
    "kind": "选择题",
    "question": "1. 如果 Java 程序的安装路径是 c:\\java ，下面环境变量的设置中正确的是（ ）。\n\n    A. PATH=C:\\java\\bin\n    B. PATH=C:\\java\\lib\n   C. classpath=.;C:\\java\n   D. classpath=.;C:\\java\\bin",
    "answer": "",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： PATH 环境变量用于让操作系统找到 javac 、java 等可执行命令，它们\n 位于 JDK 安装目录的 bin 子目录下。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "1. 如果 Java 程序的安装路径是 c:\\java ，下面环境变量的设置中正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "PATH=C:\\java\\bin"
      },
      {
        "value": "B",
        "text": "PATH=C:\\java\\lib"
      },
      {
        "value": "C",
        "text": "classpath=.;C:\\java"
      },
      {
        "value": "D",
        "text": "classpath=.;C:\\java\\bin"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A",
    "dispute": "文件答案为 A，这是为了在命令行找到 JDK 工具而配置 PATH 的常见做法；题干未明确要配置 PATH 还是 CLASSPATH，后者设置是否适用取决于类文件位置，因此不强制判分。"
  },
  {
    "id": "exam-1-3-2",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "2",
    "kind": "选择题",
    "question": "2. 以下标识符属于合法标识符的是（ ）。\n\n    A. 2mail\n    B. room\n   C. true\n   D. class",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 标识符不能以数字开头（排除 A），不能是字面量（排除 C true ）或关\n 键字（排除 D class ），只有 room 合法。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "2. 以下标识符属于合法标识符的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "2mail"
      },
      {
        "value": "B",
        "text": "room"
      },
      {
        "value": "C",
        "text": "true"
      },
      {
        "value": "D",
        "text": "class"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-3-3",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "3",
    "kind": "选择题",
    "question": "3. 采用 64 位存储的数据类型是（ ）。\n\n    A. boolean\n    B. int\n   C. long\n   D. float",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： Java 基本类型位宽：byte (8)、short / char (16)、int / float (32)、\n  long / double (64)。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "3. 采用 64 位存储的数据类型是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "boolean"
      },
      {
        "value": "B",
        "text": "int"
      },
      {
        "value": "C",
        "text": "long"
      },
      {
        "value": "D",
        "text": "float"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-3-4",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "4",
    "kind": "选择题",
    "question": "4. 下列表达式中正确的是（ ）。\n\n    A. byte b = -128;\n    B. boolean b = null;\n   C. int i = 0L;\n   D. float f = 0.9;",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： byte 的取值范围是 [-128, 127] ，故 A 正确。B 中基本类型不能赋\n  null ；C 中 long 不能隐式赋给 int ；D 中 0.9 默认为 double ，不能直接\n 赋给 float （需写 0.9f ）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "4. 下列表达式中正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "byte b = -128;"
      },
      {
        "value": "B",
        "text": "boolean b = null;"
      },
      {
        "value": "C",
        "text": "int i = 0L;"
      },
      {
        "value": "D",
        "text": "float f = 0.9;"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-3-5",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "5",
    "kind": "选择题",
    "question": "5. 在类 Test 的 main 函数中如果有唯一语句\nSystem.out.println(args[0]+args[1]); ，则执行 java Test 1 2 后输出的结\n\n果是（ ）。\n\n    A. 3\n    B. 12\n   C. 1+2\n   D. 出现异常，不能正常运行",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 命令行参数 args 为 String[] ，args[0] 为 \"1\" ，args[1] 为\n  \"2\" ，两者用 + 连接得到字符串 \"12\" 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "5. 在类 Test 的 main 函数中如果有唯一语句\nSystem.out.println(args[0]+args[1]); ，则执行 java Test 1 2 后输出的结\n\n果是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "3"
      },
      {
        "value": "B",
        "text": "12"
      },
      {
        "value": "C",
        "text": "1+2"
      },
      {
        "value": "D",
        "text": "出现异常，不能正常运行"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-3-6",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "6",
    "kind": "选择题",
    "question": "6. 下列程序段正确执行后，输出的结果是（ ）。\n\n  int i = 0;\n  for (i = 0; i <= 5; i++);\n  {\n      if (i != 6) System.out.print(i);\n  }\n\n    A. 01234\n    B. 0123456\n   C. 012345\n   D. 以上都不对",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： 注意 for 语句末尾多了一个分号 ; ，导致循环体为空。循环结束后 i\n 变为 6 ，接着进入后面的代码块，if (i != 6) 为 false ，程序无任何输出，\n 故选 D。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "6. 下列程序段正确执行后，输出的结果是（ ）。\n\n  int i = 0;\n  for (i = 0; i <= 5; i++);\n  {\n      if (i != 6) System.out.print(i);\n  }",
    "options": [
      {
        "value": "A",
        "text": "01234"
      },
      {
        "value": "B",
        "text": "0123456"
      },
      {
        "value": "C",
        "text": "012345"
      },
      {
        "value": "D",
        "text": "以上都不对"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-3-7",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "7",
    "kind": "选择题",
    "question": "7. 关于 Java 数组的表述中，错误的是（ ）。\n\n    A. 数组下标不能为表达式\n    B. 数组成分的数目是由使用 new 创建时确定的，而不是在说明时确定的\n   C. Java 数组是同类型元素的有序集合\n   D. 对数组的越界访问会引发 IndexOutOfBoundsException 异常",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： 数组下标可以是任意求值结果为整型（int 及可自动提升为 int 的\n  byte / short / char ）的表达式。数组越界抛出的\n  ArrayIndexOutOfBoundsException 是 IndexOutOfBoundsException 的子\n 类，故 D 表述成立，错误的是 A。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "7. 关于 Java 数组的表述中，错误的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "数组下标不能为表达式"
      },
      {
        "value": "B",
        "text": "数组成分的数目是由使用 new 创建时确定的，而不是在说明时确定的"
      },
      {
        "value": "C",
        "text": "Java 数组是同类型元素的有序集合"
      },
      {
        "value": "D",
        "text": "对数组的越界访问会引发 IndexOutOfBoundsException 异常"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-3-8",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "8",
    "kind": "选择题",
    "question": "8. 关于静态域的描述中，错误的是（ ）。\n\n    A. Java 中用 static 来说明的域\n    B. 不论是否创建对象，静态域都存在\n   C. 抽象类中不能有静态域\n   D. 静态域的调用方式是：类名.域名",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： 抽象类除了不能直接实例化外，与普通类一样可以包含静态域、静态方\n\n 法、实例域、构造器和非抽象方法。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "8. 关于静态域的描述中，错误的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Java 中用 static 来说明的域"
      },
      {
        "value": "B",
        "text": "不论是否创建对象，静态域都存在"
      },
      {
        "value": "C",
        "text": "抽象类中不能有静态域"
      },
      {
        "value": "D",
        "text": "静态域的调用方式是：类名.域名"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-3-9",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "9",
    "kind": "选择题",
    "question": "9. 接口中的所有方法默认为（ ）。\n\n    A. public final\n    B. final abstract\n   C. public static\n\n   D. public abstract",
    "answer": "",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： 在传统 Java（Java 8 之前）及课程教材体系中，接口中声明的普通方法\n 默认且隐含为 public abstract （注：Java 8 起接口还可显式定义 default\n 和 static 方法）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "9. 接口中的所有方法默认为（ ）。",
    "options": [
      {
        "value": "A",
        "text": "public final"
      },
      {
        "value": "B",
        "text": "final abstract"
      },
      {
        "value": "C",
        "text": "public static"
      },
      {
        "value": "D",
        "text": "public abstract"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D",
    "dispute": "文件答案为 D，适用于普通无方法体接口方法。Java 21 接口还允许 default、static 及 private 方法，题干“所有方法”过宽，因此不自动判分。"
  },
  {
    "id": "exam-1-3-10",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "10",
    "kind": "选择题",
    "question": "10. 有关在 Java 中定义实例方法和类方法的叙述正确的是（ ）。\n\n    A. 前者有 static 修饰，后者没有 static 修饰\n    B. 前者没有 static 修饰，后者有 static 修饰\n   C. 前者有 public 修饰，后者没有 public 修饰\n   D. 前者没有 public 修饰，后者有 public 修饰",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 没有 static 修饰的是实例方法（属于对象），有 static 修饰的是类方\n 法/静态方法（属于类）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "10. 有关在 Java 中定义实例方法和类方法的叙述正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "前者有 static 修饰，后者没有 static 修饰"
      },
      {
        "value": "B",
        "text": "前者没有 static 修饰，后者有 static 修饰"
      },
      {
        "value": "C",
        "text": "前者有 public 修饰，后者没有 public 修饰"
      },
      {
        "value": "D",
        "text": "前者没有 public 修饰，后者有 public 修饰"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-3-11",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "11",
    "kind": "选择题",
    "question": "11. 启动线程执行的方法是（ ）。\n\n    A. start()\n    B. run()\n   C. sleep()\n   D. init()",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： 必须调用线程对象的 start() 方法启动新线程（JVM 会为其分配调度并\n 在新线程中自动调用 run() ）；直接调用 run() 只是普通方法调用，不会开启\n 新线程。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "11. 启动线程执行的方法是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "start()"
      },
      {
        "value": "B",
        "text": "run()"
      },
      {
        "value": "C",
        "text": "sleep()"
      },
      {
        "value": "D",
        "text": "init()"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-3-12",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "12",
    "kind": "选择题",
    "question": "12. 假设 boolean b = true; ，那么表达式 b + \"hello\" 的数据类型是（ ）。\n\n    A. String\n    B. int\n   C. double\n\n   D. boolean",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： + 运算符的一侧为 String 时，另一侧的 boolean 会被自动转换为字\n 符串 \"true\" 并进行拼接，结果为 String 类型 \"truehello\" 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "12. 假设 boolean b = true; ，那么表达式 b + \"hello\" 的数据类型是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "String"
      },
      {
        "value": "B",
        "text": "int"
      },
      {
        "value": "C",
        "text": "double"
      },
      {
        "value": "D",
        "text": "boolean"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-3-13",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "13",
    "kind": "选择题",
    "question": "13. 下列关于接口和抽象类的说法中，错误的是（ ）。\n\n    A. 含有抽象方法的类必须是抽象类\n    B. 抽象类可以用 final 修饰，接口不可以\n   C. 接口与抽象类一样，不能用 new 实例化一个对象\n   D. 接口可以被继承，在派生类中实现接口的方法",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： abstract 要求类被继承实现，而 final 禁止类被继承，二者语义矛\n 盾，因此抽象类和接口都不能用 final 修饰。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "13. 下列关于接口和抽象类的说法中，错误的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "含有抽象方法的类必须是抽象类"
      },
      {
        "value": "B",
        "text": "抽象类可以用 final 修饰，接口不可以"
      },
      {
        "value": "C",
        "text": "接口与抽象类一样，不能用 new 实例化一个对象"
      },
      {
        "value": "D",
        "text": "接口可以被继承，在派生类中实现接口的方法"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-3-14",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "14",
    "kind": "选择题",
    "question": "14. 以下关于继承的叙述正确的是（ ）。\n\n    A. 抽象方法不能继承\n    B. 静态方法可以被继承\n   C. final 修饰的类可以有子类\n   D. 继承的方法的权限只能缩小不能扩大",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 静态方法可以被子类继承（可通过子类名调用），但不能被重写（只能被\n 隐藏）。A 错，子类可继承抽象方法；C 错，final 类不可派生子类；D 错，重\n 写时权限只能扩大或保持不变，不能缩小。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "14. 以下关于继承的叙述正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "抽象方法不能继承"
      },
      {
        "value": "B",
        "text": "静态方法可以被继承"
      },
      {
        "value": "C",
        "text": "final 修饰的类可以有子类"
      },
      {
        "value": "D",
        "text": "继承的方法的权限只能缩小不能扩大"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-3-15",
    "source": "历年题库 1.3 2016     年试卷（15 题）",
    "number": "15",
    "kind": "选择题",
    "question": "15. 处理异常使用的关键字是（ ）。\n\n    A. catch\n    B. switch\n   C. throws\n\n   D. throw",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： try-catch 用于捕获并处理异常；throws 用于在方法头声明可能抛出\n 的异常；throw 用于手动抛出一个异常对象。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "15. 处理异常使用的关键字是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "catch"
      },
      {
        "value": "B",
        "text": "switch"
      },
      {
        "value": "C",
        "text": "throws"
      },
      {
        "value": "D",
        "text": "throw"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2016-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-4-1",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "1",
    "kind": "选择题",
    "question": "1. 下面哪个是 Java 中非法的标识符（ ）。\n\n    A. _xpoints\n    B. r2d2\n   C. bBb$\n   D. set-flow",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： Java 标识符只能由字母、数字、下划线 _ 和美元符 $ 组成，不能包含\n 连字符 - 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "1. 下面哪个是 Java 中非法的标识符（ ）。",
    "options": [
      {
        "value": "A",
        "text": "_xpoints"
      },
      {
        "value": "B",
        "text": "r2d2"
      },
      {
        "value": "C",
        "text": "bBb$"
      },
      {
        "value": "D",
        "text": "set-flow"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-4-2",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "2",
    "kind": "选择题",
    "question": "2. 以下哪些修饰符不能用于顶层类的定义？（ ）\n\n    A. public\n    B. private\n   C. abstract\n   D. final",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 顶层类只能使用 public 或默认（包访问）权限，不能使用 private 或\n  protected （这两个修饰符仅可用于内部类）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "2. 以下哪些修饰符不能用于顶层类的定义？（ ）",
    "options": [
      {
        "value": "A",
        "text": "public"
      },
      {
        "value": "B",
        "text": "private"
      },
      {
        "value": "C",
        "text": "abstract"
      },
      {
        "value": "D",
        "text": "final"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-4-3",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "3",
    "kind": "选择题",
    "question": "3. 给定以下代码，若 Class B 的 main 方法中有下述调用，其执行结果为（ ）。\n\n  public class A {\n      private int counter = 0;\n      public static int getInstanceCount() { return counter; }\n\n      public A() { counter++; }\n  }\n  // Class B 的 main 方法中：\n  A a1 = new A();\n  A a2 = new A();\n  A a3 = new A();\n  System.out.println(A.getInstanceCount());\n\n    A. 编译报错\n    B. 3\n   C. 1\n   D. 抛出 runtime 异常",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： counter 是非静态实例变量，不能在静态方法 getInstanceCount() 中\n 直接访问，因此编译报错。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "3. 给定以下代码，若 Class B 的 main 方法中有下述调用，其执行结果为（ ）。\n\n  public class A {\n      private int counter = 0;\n      public static int getInstanceCount() { return counter; }\n\n      public A() { counter++; }\n  }\n  // Class B 的 main 方法中：\n  A a1 = new A();\n  A a2 = new A();\n  A a3 = new A();\n  System.out.println(A.getInstanceCount());",
    "options": [
      {
        "value": "A",
        "text": "编译报错"
      },
      {
        "value": "B",
        "text": "3"
      },
      {
        "value": "C",
        "text": "1"
      },
      {
        "value": "D",
        "text": "抛出 runtime 异常"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-4-4",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "4",
    "kind": "选择题",
    "question": "4. 下述代码的执行结果是（ ）。\n\n  public class Static {\n      static { int x = 5; }\n      static int x, y;\n      public static void main(String args[]) {\n          myMethod();\n          System.out.println(x++ + y + ++x);\n      }\n      public static void myMethod() { y = x-- + ++x; }\n  }\n\n    A. 2\n    B. 3\n   C. 7\n   D. 8",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： 静态块中 int x = 5; 定义的是局部变量，不影响类的静态变量 x 和\n  y （默认初始值均为 0 ）。执行 myMethod() 时：x-- 取 0 （后 x 变 -1 ），\n\n  ++x 使 x 变回 0 并取 0 ，故 y = 0 + 0 = 0 ，此时 x = 0, y = 0 。输出\n 表达式 x++ + y + ++x 从左到右求值：0 + 0 + 2 = 2 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "4. 下述代码的执行结果是（ ）。\n\n  public class Static {\n      static { int x = 5; }\n      static int x, y;\n      public static void main(String args[]) {\n          myMethod();\n          System.out.println(x++ + y + ++x);\n      }\n      public static void myMethod() { y = x-- + ++x; }\n  }",
    "options": [
      {
        "value": "A",
        "text": "2"
      },
      {
        "value": "B",
        "text": "3"
      },
      {
        "value": "C",
        "text": "7"
      },
      {
        "value": "D",
        "text": "8"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-4-5",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "5",
    "kind": "选择题",
    "question": "5. 下述代码的执行结果是（ ）。\n\n  public class Demo {\n      public static void main(String args[]) {\n          char[] c = {'南', '大'};\n          String[] s = {\"南邮\", \"南航\", \"东南\"};\n          Demo ex = new Demo();\n          ex.modify(c, s);\n          for (char c1 : c) { System.out.print(c1); }\n         System.out.print(\"不比\" + s[2] + \"差！\");\n      }\n      public void modify(char[] c, String[] s) {\n          c = new char[]{'南', '理', '工'};\n          s[s.length - 1] = \"南大\";\n      }\n  }\n\n    A. 南大不比东南差！\n    B. 南大不比南大差!\n   C. 南理工不比南大差!\n   D. 南理工不比东南差！",
    "answer": "",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： Java 参数按值传递。modify 中 c = new char[]... 只是让形参副本\n  c 指向新数组，不影响实参 c （仍为 {'南','大'} ）；而 s[s.length - 1] =\n \"南大\" 通过引用修改了原数组元素 s[2] 。故输出 南大不比南大差！。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "5. 下述代码的执行结果是（ ）。\n\n  public class Demo {\n      public static void main(String args[]) {\n          char[] c = {'南', '大'};\n          String[] s = {\"南邮\", \"南航\", \"东南\"};\n          Demo ex = new Demo();\n          ex.modify(c, s);\n          for (char c1 : c) { System.out.print(c1); }\n         System.out.print(\"不比\" + s[2] + \"差！\");\n      }\n      public void modify(char[] c, String[] s) {\n          c = new char[]{'南', '理', '工'};\n          s[s.length - 1] = \"南大\";\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "南大不比东南差！"
      },
      {
        "value": "B",
        "text": "南大不比南大差!"
      },
      {
        "value": "C",
        "text": "南理工不比南大差!"
      },
      {
        "value": "D",
        "text": "南理工不比东南差！"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B",
    "dispute": "文件答案为 B，按对象引用与数组修改分析是出题意图；源代码输出末尾为全角“！”，B 选项末尾为半角“!”。如果逐字符比较输出，B 并不完全一致，因此不自动判分。"
  },
  {
    "id": "exam-1-4-6",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "6",
    "kind": "选择题",
    "question": "6. 下述代码的执行结果是（ ）。\n\n  public class foo {\n      static String s;\n      public static void main(String[] args) {\n          System.out.println(\"s=\" + s);\n\n      }\n  }\n\n    A. 代码能够编译，打印出“s=”\n    B. 代码能够编译，打印出“s=null”\n   C. 代码不能够编译，因为 String s 没有初始化\n   D. 代码能够编译，但是当调用 toString() 时抛出 NullPointerException\n  异常",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 静态引用变量 s 会被自动初始化为默认值 null 。字符串拼接 \"s=\" +\n  s 时，null 会被转换为字面字符串 \"null\" ，不会抛出空指针异常，故输出\n  s=null 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "6. 下述代码的执行结果是（ ）。\n\n  public class foo {\n      static String s;\n      public static void main(String[] args) {\n          System.out.println(\"s=\" + s);\n\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "代码能够编译，打印出“s=”"
      },
      {
        "value": "B",
        "text": "代码能够编译，打印出“s=null”"
      },
      {
        "value": "C",
        "text": "代码不能够编译，因为 String s 没有初始化"
      },
      {
        "value": "D",
        "text": "代码能够编译，但是当调用 toString() 时抛出 NullPointerException\n  异常"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-4-7",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "7",
    "kind": "选择题",
    "question": "7. 下述代码的执行结果是（ ）。\n\n  public class Parent {\n      public String show() { return \"Hello\"; }\n  }\n  public class Child extends Parent {\n      public boolean show() {\n          return super.show().length() < 10;\n      }\n      public static void main(String[] args) {\n          Parent p = new Parent();\n          Parent c = new Child();\n          System.out.println(p.show() + \" \" + c.show());\n      }\n  }\n\n    A. Hello true\n    B. 编译报错\n   C. true Hello\n   D. Hello Hello",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 子类 Child 中的 show() 与父类 Parent 的 show() 方法名和参数列\n\n 表完全相同，但返回类型 boolean 与 String 不兼容，既不构成合法重写也不\n 构成重载，因此编译报错。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "7. 下述代码的执行结果是（ ）。\n\n  public class Parent {\n      public String show() { return \"Hello\"; }\n  }\n  public class Child extends Parent {\n      public boolean show() {\n          return super.show().length() < 10;\n      }\n      public static void main(String[] args) {\n          Parent p = new Parent();\n          Parent c = new Child();\n          System.out.println(p.show() + \" \" + c.show());\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "Hello true"
      },
      {
        "value": "B",
        "text": "编译报错"
      },
      {
        "value": "C",
        "text": "true Hello"
      },
      {
        "value": "D",
        "text": "Hello Hello"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-4-8",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "8",
    "kind": "选择题",
    "question": "8. 下列代码哪行会出错？（ ）\n\n  1) public void modify() {\n  2)     int I, j, k;\n  3)     I = 100;\n  4)     while (I > 0) {\n  5)         j = I * 2;\n  6)         System.out.println(\"The value of j is \" + j);\n  7)         k = k + 1;\n  8)         I--;\n  9)     }\n  10) }\n\n    A. line 4\n    B. line 6\n   C. line 7\n   D. line 8",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： 局部变量没有默认值，使用前必须显式初始化。第 7 行 k = k + 1; 读\n 取了未初始化的局部变量 k ，导致编译错误。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "8. 下列代码哪行会出错？（ ）\n\n  1) public void modify() {\n  2)     int I, j, k;\n  3)     I = 100;\n  4)     while (I > 0) {\n  5)         j = I * 2;\n  6)         System.out.println(\"The value of j is \" + j);\n  7)         k = k + 1;\n  8)         I--;\n  9)     }\n  10) }",
    "options": [
      {
        "value": "A",
        "text": "line 4"
      },
      {
        "value": "B",
        "text": "line 6"
      },
      {
        "value": "C",
        "text": "line 7"
      },
      {
        "value": "D",
        "text": "line 8"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-4-9",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "9",
    "kind": "选择题",
    "question": "9. 下述代码的执行结果为（ ）。\n\n  public static void main(String[] args) {\n      short a = 100, b = 200, c;\n      if ((c = a + b) >= 300)\n          if (b < a)\n              if (c >= b + 200) System.out.println(\"Hello_01\");\n              else System.out.println(\"Hell0_02\");\n          else if (c == 300) System.out.println(\"Hell0_03\");\n          else System.out.println(\"Hell0_04\");\n  }\n\n    A. Hello_02\n    B. Hello_03\n   C. Hello_04\n   D. 编译报错",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： a 、b 为 short 型，进行二元加法运算 a + b 时会自动提升为 int\n 型，结果不能直接赋给 short 变量 c （缺少强制类型转换），故编译报错。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "9. 下述代码的执行结果为（ ）。\n\n  public static void main(String[] args) {\n      short a = 100, b = 200, c;\n      if ((c = a + b) >= 300)\n          if (b < a)\n              if (c >= b + 200) System.out.println(\"Hello_01\");\n              else System.out.println(\"Hell0_02\");\n          else if (c == 300) System.out.println(\"Hell0_03\");\n          else System.out.println(\"Hell0_04\");\n  }",
    "options": [
      {
        "value": "A",
        "text": "Hello_02"
      },
      {
        "value": "B",
        "text": "Hello_03"
      },
      {
        "value": "C",
        "text": "Hello_04"
      },
      {
        "value": "D",
        "text": "编译报错"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-4-10",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "10",
    "kind": "选择题",
    "question": "10. int[][] myArray = new int[][]{new int[]{5,6,2}, new int[]\n{6,9,7,8,3}, new int[]{3,2}}; 则 myArray[2][2] 的值是（ ）。\n\n    A. 9\n    B. 2\n   C. 6\n   D. 越界",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： 下标从 0 开始，myArray[2] 是第三个一维数组 {3, 2} ，长度为 2，合\n 法下标为 0 和 1 ，访问 myArray[2][2] 会引发数组越界异常。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "10. int[][] myArray = new int[][]{new int[]{5,6,2}, new int[]\n{6,9,7,8,3}, new int[]{3,2}}; 则 myArray[2][2] 的值是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "9"
      },
      {
        "value": "B",
        "text": "2"
      },
      {
        "value": "C",
        "text": "6"
      },
      {
        "value": "D",
        "text": "越界"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-4-11",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "11",
    "kind": "选择题",
    "question": "11. 下述代码的执行结果为（ ）。\n\n  public static void main(String[] args) {\n      String s1 = new String(\"南理工\");\n      String s2 = \"南理工\";\n      System.out.print((s1 == s2) + \",\");\n      StringBuffer b1 = new StringBuffer(\"东南\");\n      StringBuffer b2 = b1;\n     b1.append(\"大学\");\n      System.out.print(b1 == b2);\n  }\n\n    A. false,true\n    B. true,true\n   C. false,false\n\n   D. true,false",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： s1 是堆中新创建的对象，s2 指向字符串常量池中的对象，引用地址不\n 同，故 s1 == s2 为 false ；b2 = b1 使两者指向同一个 StringBuffer 实\n 例，append 原地修改内容不改变引用地址，故 b1 == b2 为 true 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "11. 下述代码的执行结果为（ ）。\n\n  public static void main(String[] args) {\n      String s1 = new String(\"南理工\");\n      String s2 = \"南理工\";\n      System.out.print((s1 == s2) + \",\");\n      StringBuffer b1 = new StringBuffer(\"东南\");\n      StringBuffer b2 = b1;\n     b1.append(\"大学\");\n      System.out.print(b1 == b2);\n  }",
    "options": [
      {
        "value": "A",
        "text": "false,true"
      },
      {
        "value": "B",
        "text": "true,true"
      },
      {
        "value": "C",
        "text": "false,false"
      },
      {
        "value": "D",
        "text": "true,false"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-4-12",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "12",
    "kind": "选择题",
    "question": "12. 给定下面定义的类 Animal 、Lion 和接口 Jumpable ，以下哪个代码是正确\n的？（ ）\n\n  interface Jumpable {}\n  class Animal {}\n  class Lion extends Animal implements Jumpable {}\n\n    A. Jumpable var1 = new Jumpable();\n    B. Lion var3 = new Animal();\n   C. Jumpable var4 = new Animal();\n   D. Jumpable var5 = new Lion();",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： Lion 实现了 Jumpable 接口，接口引用可以指向其实现类对象（向上转\n 型），故 D 正确。A 不能实例化接口；B 不能将父类对象直接赋给子类引用；C\n 中 Animal 未实现 Jumpable 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "12. 给定下面定义的类 Animal 、Lion 和接口 Jumpable ，以下哪个代码是正确\n的？（ ）\n\n  interface Jumpable {}\n  class Animal {}\n  class Lion extends Animal implements Jumpable {}",
    "options": [
      {
        "value": "A",
        "text": "Jumpable var1 = new Jumpable();"
      },
      {
        "value": "B",
        "text": "Lion var3 = new Animal();"
      },
      {
        "value": "C",
        "text": "Jumpable var4 = new Animal();"
      },
      {
        "value": "D",
        "text": "Jumpable var5 = new Lion();"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-4-13",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "13",
    "kind": "选择题",
    "question": "13. 考虑下面的代码，哪个可以用来创建和初始化类 ColorPencil 对象？（ ）\n\n  class Pencil {}\n  class ColorPencil extends Pencil {\n      String color;\n      ColorPencil(String color) { this.color = color; }\n  }\n\n    A. Pencil var3 = new Pencil();\n    B. Pencil var4 = new ColorPencil(\"blue\"); （原卷引号内为颜色字符串）\n   C. ColorPencil var1 = new ColorPencil();\n\n   D. ColorPencil var2 = new ColorPencil(RED);",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： ColorPencil 定义了带 String 参数的构造器，因此不再有默认无参构\n 造器（排除 C）；A 创建的是 Pencil 而非 ColorPencil ；D 中 RED 未加引号\n 不是合法字符串；B 正确调用带参构造器并向上转型为 Pencil 引用。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "13. 考虑下面的代码，哪个可以用来创建和初始化类 ColorPencil 对象？（ ）\n\n  class Pencil {}\n  class ColorPencil extends Pencil {\n      String color;\n      ColorPencil(String color) { this.color = color; }\n  }",
    "options": [
      {
        "value": "A",
        "text": "Pencil var3 = new Pencil();"
      },
      {
        "value": "B",
        "text": "Pencil var4 = new ColorPencil(\"blue\"); （原卷引号内为颜色字符串）"
      },
      {
        "value": "C",
        "text": "ColorPencil var1 = new ColorPencil();"
      },
      {
        "value": "D",
        "text": "ColorPencil var2 = new ColorPencil(RED);"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-4-14",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "14",
    "kind": "选择题",
    "question": "14. 下述代码的执行结果是（ ）。\n\n  package njust ;\n  public class Book {\n      int pages = 2;\n      protected int interviews = 5;\n  }\n\n  package njust ;\n  public class Magazine extends Book {\n      private int totalPages() {\n          interviews = 8;\n          return this.interviews * super.interviews * pages;\n      }\n      public static void main(String[] args) {\n          System.out.println(new Magazine().totalPages());\n      }\n  }\n\n    A. 80\n    B. 128\n   C. 编译报错\n   D. 50",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： Magazine 与 Book 在同一包 njust 中，可访问 pages 和\n  interviews 。且 Magazine 并未定义同名变量 interviews 来隐藏父类域，因\n 此 this.interviews 与 super.interviews 指向同一个父类域，被赋值为 8\n 后，结果为 8 * 8 * 2 = 128 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "14. 下述代码的执行结果是（ ）。\n\n  package njust ;\n  public class Book {\n      int pages = 2;\n      protected int interviews = 5;\n  }\n\n  package njust ;\n  public class Magazine extends Book {\n      private int totalPages() {\n          interviews = 8;\n          return this.interviews * super.interviews * pages;\n      }\n      public static void main(String[] args) {\n          System.out.println(new Magazine().totalPages());\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "80"
      },
      {
        "value": "B",
        "text": "128"
      },
      {
        "value": "C",
        "text": "编译报错"
      },
      {
        "value": "D",
        "text": "50"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-4-15",
    "source": "历年题库 1.4 2017     年试卷（15 题）",
    "number": "15",
    "kind": "选择题",
    "question": "15. 下述代码的执行结果为（ ）。\n\n  public class A {\n      public A() { System.out.print(\"x\"); }\n  }\n  public class B extends A {\n      public B(String y) { System.out.print(y); }\n  }\n  public class C extends B {\n      public C(String c) { super(c); A b = new B(\"y\"); }\n  }\n  public class Demo {\n      public static void main(String args[]) { new C(\"z\"); }\n  }\n\n    A. xyxz\n    B. xzxy\n   C. 编译报错\n   D. xzy",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 执行 new C(\"z\") ：首先执行 super(\"z\") 调用 B(\"z\") ，B(\"z\") 隐\n 式先调用 A() 输出 x ，再输出 z ；接着执行 new B(\"y\") ，同样先隐式调用\n  A() 输出 x ，再输出 y 。最终输出 xzxy 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "15. 下述代码的执行结果为（ ）。\n\n  public class A {\n      public A() { System.out.print(\"x\"); }\n  }\n  public class B extends A {\n      public B(String y) { System.out.print(y); }\n  }\n  public class C extends B {\n      public C(String c) { super(c); A b = new B(\"y\"); }\n  }\n  public class Demo {\n      public static void main(String args[]) { new C(\"z\"); }\n  }",
    "options": [
      {
        "value": "A",
        "text": "xyxz"
      },
      {
        "value": "B",
        "text": "xzxy"
      },
      {
        "value": "C",
        "text": "编译报错"
      },
      {
        "value": "D",
        "text": "xzy"
      }
    ],
    "reference": "资料/exam-2013-2017.html#y2017-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-5-1",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "1",
    "kind": "选择题",
    "question": "1. class MyClass {} 是自定义类，则 MyClass.class 代表的是（ ）。\n\n    A. 方法调用\n    B. MyClass 类的非静态域\n   C. 一个对象\n   D. MyClass 类的静态域",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： MyClass.class 是类字面量，代表与 MyClass 类型关联的一个\n  java.lang.Class 类的对象。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "1. class MyClass {} 是自定义类，则 MyClass.class 代表的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "方法调用"
      },
      {
        "value": "B",
        "text": "MyClass 类的非静态域"
      },
      {
        "value": "C",
        "text": "一个对象"
      },
      {
        "value": "D",
        "text": "MyClass 类的静态域"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-5-2",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "2",
    "kind": "选择题",
    "question": "2. 接上题，MyClass o1 = new MyClass(); MyClass o2 = new MyClass(); 这\n两条语句执行后，表达式 o1 == o2 的取值是（ ）。\n\n    A. 0\n    B. 1\n   C. true\n   D. false",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： 两次 new 在堆中创建了两个不同的对象实例，== 比较引用地址，故为\n  false 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "2. 接上题，MyClass o1 = new MyClass(); MyClass o2 = new MyClass(); 这\n两条语句执行后，表达式 o1 == o2 的取值是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "0"
      },
      {
        "value": "B",
        "text": "1"
      },
      {
        "value": "C",
        "text": "true"
      },
      {
        "value": "D",
        "text": "false"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-5-3",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "3",
    "kind": "选择题",
    "question": "3. 接上题，表达式 o1.equals(o2) 的取值是（ ）。\n\n    A. true\n    B. false\n   C. !=\n   D. =",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： MyClass 未重写 Object.equals() ，继承的默认实现等价于 this ==\n  obj ，故返回 false 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "3. 接上题，表达式 o1.equals(o2) 的取值是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "true"
      },
      {
        "value": "B",
        "text": "false"
      },
      {
        "value": "C",
        "text": "!="
      },
      {
        "value": "D",
        "text": "="
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-5-4",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "4",
    "kind": "选择题",
    "question": "4. 接上题，下边哪一项是对 o1 的拷贝构造（ ）。\n\n    A. o2\n    B. new MyClass(o1)\n   C. o1.clone()\n   D. 都不是",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： Java 不像 C++ 那样自动生成默认拷贝构造器；MyClass 未显式定义\n  MyClass(MyClass) 构造器，故 B 编译不通过，A、C 也不是拷贝构造。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "4. 接上题，下边哪一项是对 o1 的拷贝构造（ ）。",
    "options": [
      {
        "value": "A",
        "text": "o2"
      },
      {
        "value": "B",
        "text": "new MyClass(o1)"
      },
      {
        "value": "C",
        "text": "o1.clone()"
      },
      {
        "value": "D",
        "text": "都不是"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-5-5",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "5",
    "kind": "选择题",
    "question": "5. 接上题，下边哪一项是对 o1 的克隆（ ）。\n\n    A. o2\n    B. new MyClass(o1)\n   C. o1.clone()\n   D. 都不是",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： Object.clone() 是 protected 方法且 MyClass 未实现 Cloneable\n 接口、也未重写 clone() ，直接调用会报错或抛出\n  CloneNotSupportedException ，故都不是合法的克隆。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "5. 接上题，下边哪一项是对 o1 的克隆（ ）。",
    "options": [
      {
        "value": "A",
        "text": "o2"
      },
      {
        "value": "B",
        "text": "new MyClass(o1)"
      },
      {
        "value": "C",
        "text": "o1.clone()"
      },
      {
        "value": "D",
        "text": "都不是"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-5-6",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "6",
    "kind": "选择题",
    "question": "6. 执行以下程序，第一行的输出结果是（ ）。\n\n  class Q {\n      static {\n          System.out.println(\"static init\");\n      }\n  }\n  public class Q1 {\n      { System.out.println(\"init\"); }\n      public static void main(String[] args) {\n          Q rQ;\n          new Q1();\n      }\n  }\n\n    A. Q1\n    B. static\n   C. init\n   D. static init",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： 仅声明引用变量 Q rQ; 不会触发类 Q 的加载与初始化，因此 Q 的静态\n 初始化块不会执行。随后 new Q1() 执行实例初始化块，输出 init 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "6. 执行以下程序，第一行的输出结果是（ ）。\n\n  class Q {\n      static {\n          System.out.println(\"static init\");\n      }\n  }\n  public class Q1 {\n      { System.out.println(\"init\"); }\n      public static void main(String[] args) {\n          Q rQ;\n          new Q1();\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "Q1"
      },
      {
        "value": "B",
        "text": "static"
      },
      {
        "value": "C",
        "text": "init"
      },
      {
        "value": "D",
        "text": "static init"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-5-7",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "7",
    "kind": "选择题",
    "question": "7. 当 int 类型变量 i = 3 、j = 2 后，语句 System.out.println(i + \"*\" +\nj + \"=\" + i * j) 的输出结果是（ ）。\n\n    A. 3*2=3*2\n    B. 3*2=6\n   C. i*j=i*j\n   D. 以上都不对",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 乘法运算符 * 优先级高于字符串连接符 + ，先计算 i * j 得 6 ，再从\n 左到右拼接为 \"3*2=6\" 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "7. 当 int 类型变量 i = 3 、j = 2 后，语句 System.out.println(i + \"*\" +\nj + \"=\" + i * j) 的输出结果是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "3*2=3*2"
      },
      {
        "value": "B",
        "text": "3*2=6"
      },
      {
        "value": "C",
        "text": "i*j=i*j"
      },
      {
        "value": "D",
        "text": "以上都不对"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-5-8",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "8",
    "kind": "选择题",
    "question": "8. 关于包声明语句和包移入语句在源程序中出现的先后顺序，正确的说法是（ ）。\n\n    A. 包声明语句在包移入语句之后\n    B. 包声明语句在包移入语句之前\n   C. 任意顺序都可以\n   D. 以上说法都不对",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： Java 源文件的语法顺序固定为：package （包声明）→ import （包移\n 入）→ 类/接口定义。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "8. 关于包声明语句和包移入语句在源程序中出现的先后顺序，正确的说法是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "包声明语句在包移入语句之后"
      },
      {
        "value": "B",
        "text": "包声明语句在包移入语句之前"
      },
      {
        "value": "C",
        "text": "任意顺序都可以"
      },
      {
        "value": "D",
        "text": "以上说法都不对"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-5-9",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "9",
    "kind": "选择题",
    "question": "9. 表达式 (null instanceof Object) 的取值为（ ）。\n\n    A. true\n    B. false\n   C. null\n   D. 不能肯定",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： null 对任何引用类型执行 instanceof 运算均返回 false 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "9. 表达式 (null instanceof Object) 的取值为（ ）。",
    "options": [
      {
        "value": "A",
        "text": "true"
      },
      {
        "value": "B",
        "text": "false"
      },
      {
        "value": "C",
        "text": "null"
      },
      {
        "value": "D",
        "text": "不能肯定"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-5-10",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "10",
    "kind": "选择题",
    "question": "10. 以上 Java 代码运行的结果是（ ）。\n\n  class Test {\n      public static void main(String[] args) {\n\n          int w = 0;\n          outer:\n          for (int x = 0; x < 5; x++) {\n              for (int y = 0; y < 100; y++) {\n                  if (x == 3)\n                      continue outer;\n                  w++;\n              }\n          }\n          System.out.println(\"w=\" + w);\n      }\n  }\n\n    A. w=100\n    B. w=200\n   C. w=300\n   D. w=400",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： 当 x == 3 时，continue outer; 直接跳过该轮外层循环剩余部分进入\n  x = 4 ，其余 4 轮（x = 0, 1, 2, 4 ）各执行 100 次 w++ ，故 w = 400 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "10. 以上 Java 代码运行的结果是（ ）。\n\n  class Test {\n      public static void main(String[] args) {\n\n          int w = 0;\n          outer:\n          for (int x = 0; x < 5; x++) {\n              for (int y = 0; y < 100; y++) {\n                  if (x == 3)\n                      continue outer;\n                  w++;\n              }\n          }\n          System.out.println(\"w=\" + w);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "w=100"
      },
      {
        "value": "B",
        "text": "w=200"
      },
      {
        "value": "C",
        "text": "w=300"
      },
      {
        "value": "D",
        "text": "w=400"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-5-11",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "11",
    "kind": "选择题",
    "question": "11. 首创 Android 的公司是（ ）。\n\n    A. Microsoft 公司\n    B. Sun 公司\n   C. IBM 公司\n   D. Google 公司",
    "answer": "",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： 课程教材与标准答案口径均以 Google 公司作为 Android 技术的代表创立/\n 主导方（历史细节：Android Inc. 由 Andy Rubin 等创立，2005 年被 Google 收\n 购后正式推出 Android 系统）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "11. 首创 Android 的公司是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Microsoft 公司"
      },
      {
        "value": "B",
        "text": "Sun 公司"
      },
      {
        "value": "C",
        "text": "IBM 公司"
      },
      {
        "value": "D",
        "text": "Google 公司"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D",
    "dispute": "文件答案为 D（Google），符合后来主导和发布 Android 的常见课堂说法；“首创”没有交代早期 Android 团队与公司被 Google 收购前的历史，题意含糊。"
  },
  {
    "id": "exam-1-5-12",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "12",
    "kind": "选择题",
    "question": "12. 若要在自定义的类中改写 Object 类中的 toString() 方法，则形参的类型可\n以是（ ）。\n\n    A. Object\n    B. 不能有形参\n   C. String\n   D. System",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 方法重写要求参数列表与父类完全一致，Object.toString() 是无参方\n 法，若添加形参则变成重载而非重写。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "12. 若要在自定义的类中改写 Object 类中的 toString() 方法，则形参的类型可\n以是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Object"
      },
      {
        "value": "B",
        "text": "不能有形参"
      },
      {
        "value": "C",
        "text": "String"
      },
      {
        "value": "D",
        "text": "System"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-5-13",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "13",
    "kind": "选择题",
    "question": "13. 当定义某类型 T 的一个对象引用 ref 之后，下面哪种说法不正确（ ）。\n\n    A. ref 可指向属于类型 T 的任一个对象\n    B. 类型 T 或其任一子类的对象都可赋予 ref\n   C. ref 指向一个由类型 T 创建的对象\n   D. 类型 T 可以是一个接口类型",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： 仅声明引用 T ref; 时它尚未指向任何对象，且即便赋值后，ref 也可\n 以指向 T 的子类或实现类创建的对象（若 T 是抽象类或接口，根本不能由 T\n 直接创建对象），故 C 错。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "13. 当定义某类型 T 的一个对象引用 ref 之后，下面哪种说法不正确（ ）。",
    "options": [
      {
        "value": "A",
        "text": "ref 可指向属于类型 T 的任一个对象"
      },
      {
        "value": "B",
        "text": "类型 T 或其任一子类的对象都可赋予 ref"
      },
      {
        "value": "C",
        "text": "ref 指向一个由类型 T 创建的对象"
      },
      {
        "value": "D",
        "text": "类型 T 可以是一个接口类型"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-5-14",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "14",
    "kind": "选择题",
    "question": "14. 对于以下 Java 代码，运行主类得到的输出结果是（ ）。\n\n  class SuperClass {\n      int x;\n      void method0() { method1(); }\n      private void method1() { x = 11; }\n  }\n  public class SubClass extends SuperClass {\n      int x;\n      private void method1() { x = 2; }\n      public static void main(String[] args) {\n          SubClass rSub = new SubClass();\n          SuperClass rSuper = rSub;\n          rSub.method0();\n          System.out.println(rSuper.x + \",\" + rSub.x);\n\n      }\n  }\n\n    A. 0,2\n    B. 11,2\n   C. 11,0\n   D. 2,11",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： 父类中的 method1() 是 private 的，不会被子类继承或重写。因此\n  rSub.method0() 内部调用的仍是父类的 private method1() ，将父类的 x 改\n 为 11 ，而子类的 x 保持默认值 0 ，输出 11,0 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "14. 对于以下 Java 代码，运行主类得到的输出结果是（ ）。\n\n  class SuperClass {\n      int x;\n      void method0() { method1(); }\n      private void method1() { x = 11; }\n  }\n  public class SubClass extends SuperClass {\n      int x;\n      private void method1() { x = 2; }\n      public static void main(String[] args) {\n          SubClass rSub = new SubClass();\n          SuperClass rSuper = rSub;\n          rSub.method0();\n          System.out.println(rSuper.x + \",\" + rSub.x);\n\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "0,2"
      },
      {
        "value": "B",
        "text": "11,2"
      },
      {
        "value": "C",
        "text": "11,0"
      },
      {
        "value": "D",
        "text": "2,11"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-5-15",
    "source": "历年题库 1.5 2018     年试卷（15 题）",
    "number": "15",
    "kind": "选择题",
    "question": "15. 编译并运行该主类得到的结果是（ ）。\n\n  public class Test {\n      public static void main(String[] args) {\n          static double x = 0;\n          System.out.println(x + 2);\n      }\n  }\n\n    A. 2\n    B. 2.0\n   C. 0\n   D. 该程序有错误，无法正确编译",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： static 只能修饰类成员（成员变量、方法、初始化块、内部类），不能\n 修饰方法内部的局部变量，编译报错。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "15. 编译并运行该主类得到的结果是（ ）。\n\n  public class Test {\n      public static void main(String[] args) {\n          static double x = 0;\n          System.out.println(x + 2);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "2"
      },
      {
        "value": "B",
        "text": "2.0"
      },
      {
        "value": "C",
        "text": "0"
      },
      {
        "value": "D",
        "text": "该程序有错误，无法正确编译"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2018-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-6-1",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "1",
    "kind": "选择题",
    "question": "1. 关于 unicode 码，正确的说法是（ ）。\n\n    A. 1 个字节\n\n    B. 2 个字节\n   C. 4 个字节\n   D. 8 个字节",
    "answer": "",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 按 Java 课程教材口径，Java 内部 char 采用 16 位（2 字节）Unicode\n 编码。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "1. 关于 unicode 码，正确的说法是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "1 个字节"
      },
      {
        "value": "B",
        "text": "2 个字节"
      },
      {
        "value": "C",
        "text": "4 个字节"
      },
      {
        "value": "D",
        "text": "8 个字节"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B",
    "dispute": "文件按教材口径选择 16 位或 2 字节；这是 Java char / UTF-16 码元的宽度，不能概括为 Unicode 字符或所有编码形式固定占 16 位。题干不够明确，因此不自动判分。"
  },
  {
    "id": "exam-1-6-2",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "2",
    "kind": "选择题",
    "question": "2. 关于 bytecode 码，正确的说法是（ ）。\n\n    A. 1 个字节\n    B. 2 个字节\n   C. java 编译后的中间代码\n   D. unicode 码的替代编码",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： Bytecode（字节码）是 javac 将 .java 源码编译后生成的 .class 平\n 台无关中间代码，由 JVM 解释或即时编译执行。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "2. 关于 bytecode 码，正确的说法是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "1 个字节"
      },
      {
        "value": "B",
        "text": "2 个字节"
      },
      {
        "value": "C",
        "text": "java 编译后的中间代码"
      },
      {
        "value": "D",
        "text": "unicode 码的替代编码"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-6-3",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "3",
    "kind": "选择题",
    "question": "3. 当对一个方法进行改写时，与此最为密切的面向对象特性包括（ ）。\n\n    A. 封装性和多态性\n    B. 解释性和跨平台性\n   C. 继承性和多态性\n   D. 封装性和继承性",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： 方法改写（Override）发生在父子类继承体系中，并在运行时通过动态绑\n 定实现多态性。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "3. 当对一个方法进行改写时，与此最为密切的面向对象特性包括（ ）。",
    "options": [
      {
        "value": "A",
        "text": "封装性和多态性"
      },
      {
        "value": "B",
        "text": "解释性和跨平台性"
      },
      {
        "value": "C",
        "text": "继承性和多态性"
      },
      {
        "value": "D",
        "text": "封装性和继承性"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-6-4",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "4",
    "kind": "选择题",
    "question": "4. 编译、运行该程序，得到的结果为（ ）。\n\n  public class test {\n      public static void main(String[] args) {\n\n          String[] y = {\"4\", \"5\"};\n          y = {\"a\", \"b\"};\n          System.out.println(y[0]);\n      }\n  }\n\n    A. 4\n    B. a\n   C. 编译报错\n   D. null",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： 简写数组初始化器 {\"a\", \"b\"} 只能在声明数组变量的同时使用，不能\n 用于后续重新赋值（重新赋值必须写作 y = new String[]{\"a\", \"b\"}; ），故编\n 译报错。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "4. 编译、运行该程序，得到的结果为（ ）。\n\n  public class test {\n      public static void main(String[] args) {\n\n          String[] y = {\"4\", \"5\"};\n          y = {\"a\", \"b\"};\n          System.out.println(y[0]);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "4"
      },
      {
        "value": "B",
        "text": "a"
      },
      {
        "value": "C",
        "text": "编译报错"
      },
      {
        "value": "D",
        "text": "null"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-6-5",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "5",
    "kind": "选择题",
    "question": "5. 创建对象时，关于初始化块和构造器的执行顺序，下面说法中正确的是（ ）。\n\n    A. 先执行初始化块，后执行构造器\n    B. 先执行构造器，后执行初始化块\n   C. 源代码中，先执行写在前边的\n   D. 由调用构造器时给出的实参决定",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： 创建对象时，在调用父类构造器之后，会按源码顺序先执行本类的实例变\n 量显式初始化与实例初始化块，最后才执行本类构造器方法体。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "5. 创建对象时，关于初始化块和构造器的执行顺序，下面说法中正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "先执行初始化块，后执行构造器"
      },
      {
        "value": "B",
        "text": "先执行构造器，后执行初始化块"
      },
      {
        "value": "C",
        "text": "源代码中，先执行写在前边的"
      },
      {
        "value": "D",
        "text": "由调用构造器时给出的实参决定"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-6-6",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "6",
    "kind": "选择题",
    "question": "6. 执行该程序，第一行的输出结果是（ ）。\n\n  class Q1 {\n      {\n          System.out.println(\"init\");\n      }\n      public static void main(String[] args) {\n          new Q1();\n      }\n      static {\n\n          System.out.println(\"static init\");\n      }\n  }\n\n    A. Q1\n    B. static\n   C. init\n   D. static init",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： 类初始化早于对象实例化，因此先执行 static 静态初始化块，第一行输\n 出 static init 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "6. 执行该程序，第一行的输出结果是（ ）。\n\n  class Q1 {\n      {\n          System.out.println(\"init\");\n      }\n      public static void main(String[] args) {\n          new Q1();\n      }\n      static {\n\n          System.out.println(\"static init\");\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "Q1"
      },
      {
        "value": "B",
        "text": "static"
      },
      {
        "value": "C",
        "text": "init"
      },
      {
        "value": "D",
        "text": "static init"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-6-7",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "7",
    "kind": "选择题",
    "question": "7. 假定有如下类型层次：Cake 和 Scone 继承 Dessert ，ChocolateCake 继承\nCake ，ButteredScone 继承 Scone 。已定义好如下 3 种名复用方法：\n\n  ① void moorge(Dessert d, Scone s)\n\n  ② void moorge(Cake c, Dessert d)\n\n  ③ void moorge(ChocolateCake cc, Scone s)\n\n考虑调用 moorge(chocolateCakeRef, butteredSconeRef); （第 1、2 个实参分\n别为 ChocolateCake 和 ButteredScone 类型），哪个方法将真正被调用？（ ）\n\n    A. ①\n    B. ②\n   C. ③\n   D. 编译不通过",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： 三个重载方法均与实参兼容。比较最具体（most specific）方法：③ 的参\n 数类型 (ChocolateCake, Scone) 可以同时赋给 ① (Dessert, Scone) 和 ②\n  (Cake, Dessert) ，因此 ③ 严格比 ① 和 ② 更具体，成为唯一最佳匹配。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "7. 假定有如下类型层次：Cake 和 Scone 继承 Dessert ，ChocolateCake 继承\nCake ，ButteredScone 继承 Scone 。已定义好如下 3 种名复用方法：\n\n  ① void moorge(Dessert d, Scone s)\n\n  ② void moorge(Cake c, Dessert d)\n\n  ③ void moorge(ChocolateCake cc, Scone s)\n\n考虑调用 moorge(chocolateCakeRef, butteredSconeRef); （第 1、2 个实参分\n别为 ChocolateCake 和 ButteredScone 类型），哪个方法将真正被调用？（ ）",
    "options": [
      {
        "value": "A",
        "text": "①"
      },
      {
        "value": "B",
        "text": "②"
      },
      {
        "value": "C",
        "text": "③"
      },
      {
        "value": "D",
        "text": "编译不通过"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-6-8",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "8",
    "kind": "选择题",
    "question": "8. 正确编译后，在命令行方式下输入 java Echo 1 2 3 并回车，输出的结果是（\n）。\n\n  public class Echo {\n      public static void main(String[] args) {\n          if (args.length > 0)\n              for (int i = 1; i < args.length; i++)\n                  args[0] += args[i];\n          System.out.print(args[0]);\n      }\n  }\n\n    A. 6\n    B. 5\n   C. 123\n   D. 1",
    "answer": "",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： args 为 {\"1\", \"2\", \"3\"} ，循环将 args[1] 和 args[2] 以字符串形\n 式依次拼接到 args[0] 后面，最终输出 123 。（注：原卷截图 args[0] +=\n  args[i] 末尾漏印分号，题干前提已写明“正确编译后”。）",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "8. 正确编译后，在命令行方式下输入 java Echo 1 2 3 并回车，输出的结果是（\n）。\n\n  public class Echo {\n      public static void main(String[] args) {\n          if (args.length > 0)\n              for (int i = 1; i < args.length; i++)\n                  args[0] += args[i];\n          System.out.print(args[0]);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "6"
      },
      {
        "value": "B",
        "text": "5"
      },
      {
        "value": "C",
        "text": "123"
      },
      {
        "value": "D",
        "text": "1"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C",
    "dispute": "文件答案为 C，对应整理文件中已补分号的代码。该文件解析称原卷截图漏印分号；若确实缺分号则代码编译失败。当前没有原始截图独立核实。"
  },
  {
    "id": "exam-1-6-9",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "9",
    "kind": "选择题",
    "question": "9. 对于类成员的访问控制，从宽松到严格的顺序为（ ）。\n\n    A. public 、protected 、package 、private\n    B. public 、package 、protected 、private\n   C. public 、static 、abstract 、private\n   D. public 、abstract 、final 、private",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： 访问范围由大到小依次为：public （任意处）> protected （同包及不\n 同包子类）> package （默认，仅同包）> private （仅本类）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "9. 对于类成员的访问控制，从宽松到严格的顺序为（ ）。",
    "options": [
      {
        "value": "A",
        "text": "public 、protected 、package 、private"
      },
      {
        "value": "B",
        "text": "public 、package 、protected 、private"
      },
      {
        "value": "C",
        "text": "public 、static 、abstract 、private"
      },
      {
        "value": "D",
        "text": "public 、abstract 、final 、private"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-6-10",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "10",
    "kind": "选择题",
    "question": "10. 编译并运行该程序，得到的输出结果是（ ）。\n\n  public class SuperClass {\n      SuperClass(int ars1) {\n          System.out.print(\"SuperClass+\");\n      }\n\n  }\n  public class SubClass extends SuperClass {\n      SubClass() {\n          System.out.println(\"SubClass\");\n      }\n      public static void main(String[] args) {\n          new SubClass();\n      }\n  }\n\n    A. SuperClass+SubClass\n    B. SubClass\n   C. SuperClass+\n   D. 编译报错",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： SuperClass 显式定义了有参构造器，因此编译器不再提供默认无参构造\n 器。SubClass() 第一行未显式调用 super(实参) ，编译器隐式插入 super();\n 时找不到父类无参构造器，导致编译报错。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "10. 编译并运行该程序，得到的输出结果是（ ）。\n\n  public class SuperClass {\n      SuperClass(int ars1) {\n          System.out.print(\"SuperClass+\");\n      }\n\n  }\n  public class SubClass extends SuperClass {\n      SubClass() {\n          System.out.println(\"SubClass\");\n      }\n      public static void main(String[] args) {\n          new SubClass();\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "SuperClass+SubClass"
      },
      {
        "value": "B",
        "text": "SubClass"
      },
      {
        "value": "C",
        "text": "SuperClass+"
      },
      {
        "value": "D",
        "text": "编译报错"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-6-11",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "11",
    "kind": "选择题",
    "question": "11. 编译并运行该程序，得到的输出结果是（ ）。\n\n  public class SuperClass {\n      int x;\n      void method() { x = 1; }\n  }\n  public class SubClass extends SuperClass {\n      int x;\n      public static void main(String[] args) {\n          SubClass rSub = new SubClass();\n          SuperClass rSuper = rSub;\n          rSub.method();\n          System.out.println(rSuper.x + \",\" + rSub.x);\n      }\n  }\n\n    A. 0,0\n    B. 1,0\n   C. 0,1\n\n   D. 1,1",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： rSub.method() 执行继承自 SuperClass 的方法，该方法修改的是\n  SuperClass 中声明的 x （变为 1 ），子类隐藏的 x 保持默认值 0 。故输出\n  1,0 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "11. 编译并运行该程序，得到的输出结果是（ ）。\n\n  public class SuperClass {\n      int x;\n      void method() { x = 1; }\n  }\n  public class SubClass extends SuperClass {\n      int x;\n      public static void main(String[] args) {\n          SubClass rSub = new SubClass();\n          SuperClass rSuper = rSub;\n          rSub.method();\n          System.out.println(rSuper.x + \",\" + rSub.x);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "0,0"
      },
      {
        "value": "B",
        "text": "1,0"
      },
      {
        "value": "C",
        "text": "0,1"
      },
      {
        "value": "D",
        "text": "1,1"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-6-12",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "12",
    "kind": "选择题",
    "question": "12. 编译并运行该程序，得到的输出结果是（ ）。\n\n  public class SuperClass {\n      int x;\n      void method0() { method1(); }\n      void method1() { x = 1; }\n  }\n  public class SubClass extends SuperClass {\n      int x;\n      void method1() { x = 2; }\n      public static void main(String[] args) {\n          SubClass rSub = new SubClass();\n          SuperClass rSuper = rSub;\n          rSuper.method0();\n          System.out.println(rSuper.x + \",\" + rSub.x);\n      }\n  }\n\n    A. 0,0\n    B. 1,0\n   C. 0,2\n   D. 1,2",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： method1() 被子类重写，rSuper.method0() 内部调用 method1() 时\n 动态绑定到实际类型 SubClass 的 method1() ，修改子类 x = 2 ，父类 x 仍\n 为 0 ，输出 0,2 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "12. 编译并运行该程序，得到的输出结果是（ ）。\n\n  public class SuperClass {\n      int x;\n      void method0() { method1(); }\n      void method1() { x = 1; }\n  }\n  public class SubClass extends SuperClass {\n      int x;\n      void method1() { x = 2; }\n      public static void main(String[] args) {\n          SubClass rSub = new SubClass();\n          SuperClass rSuper = rSub;\n          rSuper.method0();\n          System.out.println(rSuper.x + \",\" + rSub.x);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "0,0"
      },
      {
        "value": "B",
        "text": "1,0"
      },
      {
        "value": "C",
        "text": "0,2"
      },
      {
        "value": "D",
        "text": "1,2"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-6-13",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "13",
    "kind": "选择题",
    "question": "13. 编译并运行该程序，得到的输出结果是（ ）。\n\n  public class SuperClass {\n      int x;\n      void method0() { method1(); }\n      private void method1() { x = 1; }\n  }\n  public class SubClass extends SuperClass {\n      int x;\n      void method1() { x = 2; }\n      public static void main(String[] args) {\n          SubClass rSub = new SubClass();\n          SuperClass rSuper = rSub;\n          rSuper.method0();\n          System.out.println(rSuper.x + \",\" + rSub.x);\n      }\n  }\n\n    A. 0,2\n    B. 1,2\n   C. 0,0\n   D. 1,0",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： SuperClass.method1() 是 private 的，不参与重写与动态分派。\n  rSuper.method0() 调用的是父类自己的 private method1() ，将父类 x 改\n 为 1 ，子类 x 仍为 0 ，输出 1,0 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "13. 编译并运行该程序，得到的输出结果是（ ）。\n\n  public class SuperClass {\n      int x;\n      void method0() { method1(); }\n      private void method1() { x = 1; }\n  }\n  public class SubClass extends SuperClass {\n      int x;\n      void method1() { x = 2; }\n      public static void main(String[] args) {\n          SubClass rSub = new SubClass();\n          SuperClass rSuper = rSub;\n          rSuper.method0();\n          System.out.println(rSuper.x + \",\" + rSub.x);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "0,2"
      },
      {
        "value": "B",
        "text": "1,2"
      },
      {
        "value": "C",
        "text": "0,0"
      },
      {
        "value": "D",
        "text": "1,0"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-6-14",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "14",
    "kind": "选择题",
    "question": "14. 编译并运行该程序，得到的第 1 行输出结果是（ ）。\n\n  public class MyClass { int x = 1; }\n  public class MySubClass extends MyClass { int y = 2; }\n  public class MyClassOne {\n      int w;\n      void method(Object o) { System.out.println(\"OK\"); }\n      void method(MySubClass o) { System.out.println(o.y); }\n  }\n  public class Test {\n      public static void main(String[] args) {\n          MyClassOne p = new MyClassOne();\n          MySubClass p1 = new MySubClass();\n\n          p.method(\"Hello\");\n          MyClass p2 = p1;\n          p.method(p2);\n      }\n  }\n\n    A. 2\n    B. Hello\n   C. OK\n   D. 1",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： p.method(\"Hello\") 传入 String 实参，仅与 method(Object) 兼\n 容，输出 OK 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "14. 编译并运行该程序，得到的第 1 行输出结果是（ ）。\n\n  public class MyClass { int x = 1; }\n  public class MySubClass extends MyClass { int y = 2; }\n  public class MyClassOne {\n      int w;\n      void method(Object o) { System.out.println(\"OK\"); }\n      void method(MySubClass o) { System.out.println(o.y); }\n  }\n  public class Test {\n      public static void main(String[] args) {\n          MyClassOne p = new MyClassOne();\n          MySubClass p1 = new MySubClass();\n\n          p.method(\"Hello\");\n          MyClass p2 = p1;\n          p.method(p2);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "2"
      },
      {
        "value": "B",
        "text": "Hello"
      },
      {
        "value": "C",
        "text": "OK"
      },
      {
        "value": "D",
        "text": "1"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-6-15",
    "source": "历年题库 1.6 2021     年试卷（15 题）",
    "number": "15",
    "kind": "选择题",
    "question": "15. 接上题，得到的第 2 行输出结果是（ ）。\n\n    A. 2\n    B. Hello\n   C. OK\n   D. 1",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： 方法重载在编译期根据实参的声明类型决定。p2 的声明类型为\n  MyClass （尽管运行时指向 MySubClass 对象），MyClass 不能隐式转换为\n  MySubClass ，只能匹配 method(Object) ，因此仍输出 OK 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "15. 接上题，得到的第 2 行输出结果是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "2"
      },
      {
        "value": "B",
        "text": "Hello"
      },
      {
        "value": "C",
        "text": "OK"
      },
      {
        "value": "D",
        "text": "1"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2021-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-7-1",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "1",
    "kind": "选择题",
    "question": "1. 假设主类 Commander 所属的包为 cn.edu.njust ，Commander.class 位于\n/foo/cn/edu/njust/ 目录中，当前的目录是 /foo/ ，classpath 中包含了 .\n（当前目录），下面哪一条命令能运行主类 Commander ？（ ）\n\n    A. java Commander\n    B. java cn.edu.njust.Commander\n   C. java cn/edu/njust/Commander\n\n   D. java -cp cn/edu/njust Commander",
    "answer": "",
    "sourceAnswer": "B",
    "explanation": "【独立复核：本题单选有歧义】Java 21 的 java 启动器既接受点分隔类名，也接受斜杠形式；在类路径配置正确的条件下，B 和 C 均可能启动。原资料只判 B 不可靠。\n\n原资料解析：\nB\n 解析： 运行带包的类时，必须在包根路径（/foo/ ）下使用类的全限定名（包名\n + 点号 + 类名），即 java cn.edu.njust.Commander 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "1. 假设主类 Commander 所属的包为 cn.edu.njust ，Commander.class 位于\n/foo/cn/edu/njust/ 目录中，当前的目录是 /foo/ ，classpath 中包含了 .\n（当前目录），下面哪一条命令能运行主类 Commander ？（ ）",
    "options": [
      {
        "value": "A",
        "text": "java Commander"
      },
      {
        "value": "B",
        "text": "java cn.edu.njust.Commander"
      },
      {
        "value": "C",
        "text": "java cn/edu/njust/Commander"
      },
      {
        "value": "D",
        "text": "java -cp cn/edu/njust Commander"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B",
    "dispute": "文件答案为 B。独立实测 Java 8 和 Java 21 都能接受题中斜杠形式的类名；在类路径配置正确时 B、C 均可启动，单选题有歧义，故不自动判分。"
  },
  {
    "id": "exam-1-7-2",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "2",
    "kind": "选择题",
    "question": "2. 给定以下代码，上述代码第 12 行可以插入下面哪个代码？（ ）\n\n  11. public interface Status {\n  12.     /* 在此处插入代码 */ int MY_VALUE = 10; }\n\n    A. final\n    B. protected\n   C. abstract\n   D. native",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： 接口中的成员变量隐含为 public static final ，因此只能显式添加\n  public 、static 、final 中的修饰符，不能使用 protected 、abstract 或\n  native 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "2. 给定以下代码，上述代码第 12 行可以插入下面哪个代码？（ ）\n\n  11. public interface Status {\n  12.     /* 在此处插入代码 */ int MY_VALUE = 10; }",
    "options": [
      {
        "value": "A",
        "text": "final"
      },
      {
        "value": "B",
        "text": "protected"
      },
      {
        "value": "C",
        "text": "abstract"
      },
      {
        "value": "D",
        "text": "native"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-7-3",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "3",
    "kind": "选择题",
    "question": "3. 下述代码的执行结果是（ ）。\n\n  public class Batman {\n      int squares = 81;\n      public static void main(String[] args) { new Batman().go(); }\n      void go() { incr(++squares); System.out.println(squares); }\n      void incr(int squares) { squares += 10; }\n  }\n\n    A. 81\n    B. 82\n   C. 92\n   D. 编译报错",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： ++squares 先将实例变量 squares 自增为 82 ，再将其值按值传递给\n  incr 的形参 squares 。incr 内部对局部形参 += 10 不影响实例变量，故输\n 出 82 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "3. 下述代码的执行结果是（ ）。\n\n  public class Batman {\n      int squares = 81;\n      public static void main(String[] args) { new Batman().go(); }\n      void go() { incr(++squares); System.out.println(squares); }\n      void incr(int squares) { squares += 10; }\n  }",
    "options": [
      {
        "value": "A",
        "text": "81"
      },
      {
        "value": "B",
        "text": "82"
      },
      {
        "value": "C",
        "text": "92"
      },
      {
        "value": "D",
        "text": "编译报错"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-7-4",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "4",
    "kind": "选择题",
    "question": "4. 下述代码的执行结果是（ ）。\n\n  public class Boxer1 {\n      Integer i;\n      int x;\n      public Boxer1(int y) { x = i + y; System.out.println(x); }\n      public static void main(String[] args) { new Boxer1(new\n  Integer(4)); }\n  }\n\n    A. 4\n    B. 5\n   C. 编译报错\n   D. 运行时抛异常",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： 成员变量 Integer i 为引用类型，默认值为 null 。构造器中执行 i +\n  y 时会对 i 进行自动拆箱（调用 i.intValue() ），从而在运行时抛出\n  NullPointerException 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "4. 下述代码的执行结果是（ ）。\n\n  public class Boxer1 {\n      Integer i;\n      int x;\n      public Boxer1(int y) { x = i + y; System.out.println(x); }\n      public static void main(String[] args) { new Boxer1(new\n  Integer(4)); }\n  }",
    "options": [
      {
        "value": "A",
        "text": "4"
      },
      {
        "value": "B",
        "text": "5"
      },
      {
        "value": "C",
        "text": "编译报错"
      },
      {
        "value": "D",
        "text": "运行时抛异常"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-7-5",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "5",
    "kind": "选择题",
    "question": "5. 下述代码的执行结果是（ ）。\n\n  public class StaticField {\n      static int i = 7;\n      public static void main(String[] args) {\n          StaticField obj = new StaticField();\n          obj.i++; StaticField.i++; obj.i++;\n          System.out.println(StaticField.i + \" \" + obj.i);\n      }\n  }\n\n    A. 7 10\n    B. 编译报错\n   C. 10 10\n   D. 8 9",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： 静态变量 i 为类及所有实例共享。无论是 obj.i++ 还是\n  StaticField.i++ 都操作同一个变量，三次自增后 i 为 10 ，故输出 10\n  10 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "5. 下述代码的执行结果是（ ）。\n\n  public class StaticField {\n      static int i = 7;\n      public static void main(String[] args) {\n          StaticField obj = new StaticField();\n          obj.i++; StaticField.i++; obj.i++;\n          System.out.println(StaticField.i + \" \" + obj.i);\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "7 10"
      },
      {
        "value": "B",
        "text": "编译报错"
      },
      {
        "value": "C",
        "text": "10 10"
      },
      {
        "value": "D",
        "text": "8 9"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-7-6",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "6",
    "kind": "选择题",
    "question": "6. 下述代码的执行结果是（ ）。\n\n  interface DeclareStuff { int EASY = 3; void doStuff(int t); }\n  public class TestDeclare implements DeclareStuff {\n      public static void main(String[] args) { int x = 5; new\n  TestDeclare().doStuff(++x); }\n      void doStuff(int s) { s += EASY + ++s; System.out.println(\"s\n  \" + s); }\n  }\n\n    A. s 10\n    B. s 14\n   C. s 16\n   D. 编译报错",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： 接口中的 doStuff(int t) 默认为 public abstract ，实现类中 void\n  doStuff(int s) 未写 public （变成默认包权限），缩小了访问权限，导致编\n 译报错。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "6. 下述代码的执行结果是（ ）。\n\n  interface DeclareStuff { int EASY = 3; void doStuff(int t); }\n  public class TestDeclare implements DeclareStuff {\n      public static void main(String[] args) { int x = 5; new\n  TestDeclare().doStuff(++x); }\n      void doStuff(int s) { s += EASY + ++s; System.out.println(\"s \" + s); }\n  }\n\n【排版说明】字符串中的断行已按原题意恢复。",
    "options": [
      {
        "value": "A",
        "text": "s 10"
      },
      {
        "value": "B",
        "text": "s 14"
      },
      {
        "value": "C",
        "text": "s 16"
      },
      {
        "value": "D",
        "text": "编译报错"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D",
    "image": "slides/exam-page-45.jpg",
    "imageInitiallyHidden": true
  },
  {
    "id": "exam-1-7-7",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "7",
    "kind": "选择题",
    "question": "7. 下述代码的执行结果是（ ）。\n\n  public class Parent1 { public static int callSize(int a, int b) {\n  return a * b; } }\n  public class Child1 extends Parent1 {\n      public int callSize(int a, int b) { return\n\n  Parent1.callSize(a, b) * 8; }\n  }\n  public class Test {\n      public static void main(String[] args) {\n          Parent1 p = new Child1();\n  System.out.println(p.callSize(2, 3));\n      }\n  }\n\n    A. 编译报错\n    B. 运行时抛异常\n   C. 6\n   D. 48",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： Java 规定：子类的实例方法不能覆盖（override）父类的静态方法，同样\n 子类的静态方法也不能隐藏父类的实例方法。Child1 用非静态方法 callSize\n 覆盖父类静态方法 callSize ，编译报错。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "7. 下述代码的执行结果是（ ）。\n\n  public class Parent1 { public static int callSize(int a, int b) {\n  return a * b; } }\n  public class Child1 extends Parent1 {\n      public int callSize(int a, int b) { return\n\n  Parent1.callSize(a, b) * 8; }\n  }\n  public class Test {\n      public static void main(String[] args) {\n          Parent1 p = new Child1();\n  System.out.println(p.callSize(2, 3));\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "编译报错"
      },
      {
        "value": "B",
        "text": "运行时抛异常"
      },
      {
        "value": "C",
        "text": "6"
      },
      {
        "value": "D",
        "text": "48"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-7-8",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "8",
    "kind": "选择题",
    "question": "8. 给定以下代码，下面哪个描述是正确的？（ ）\n\n  // Acc.java\n  package p1 ;\n  public class Acc { int p; private int q; protected int r; public\n  int s; }\n  // Test.java\n  package p2 ;\n  import p1. Acc;\n  public class Test extends Acc {\n      public static void main(String[] args) { Acc obj = new\n  Test(); ... }\n  }\n\n    A. 在上述 main 方法中可以使用 obj.p 和 obj.s\n    B. 在上述 main 方法中只能使用 obj.s\n   C. 在上述 main 方法中可以使用 obj.r 和 obj.s\n   D. 在上述 main 方法中可以使用 obj.r 和 obj.s 和 obj.p",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： Test 与 Acc 在不同包中：q 为 private 不可访问；p 为默认包权限\n 跨包不可访问；r 为 protected ，跨包子类中只能通过子类自身类型（Test\n 或其子类）的引用访问，不能通过父类引用 Acc obj 访问。因此只能使用\n  public 的 obj.s 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "8. 给定以下代码，下面哪个描述是正确的？（ ）\n\n  // Acc.java\n  package p1 ;\n  public class Acc { int p; private int q; protected int r; public\n  int s; }\n  // Test.java\n  package p2 ;\n  import p1. Acc;\n  public class Test extends Acc {\n      public static void main(String[] args) { Acc obj = new\n  Test(); ... }\n  }",
    "options": [
      {
        "value": "A",
        "text": "在上述 main 方法中可以使用 obj.p 和 obj.s"
      },
      {
        "value": "B",
        "text": "在上述 main 方法中只能使用 obj.s"
      },
      {
        "value": "C",
        "text": "在上述 main 方法中可以使用 obj.r 和 obj.s"
      },
      {
        "value": "D",
        "text": "在上述 main 方法中可以使用 obj.r 和 obj.s 和 obj.p"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-7-9",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "9",
    "kind": "选择题",
    "question": "9. 下述代码的执行结果是（ ）。\n\n  class A { public void test() { System.out.print(\"A\"); } }\n  class B extends A {\n      public void test() throws ArithmeticException {\n  System.out.print(\"B\"); }\n  }\n  class C extends A {\n      public void test() { System.out.print(\"C\"); }\n      public static void main(String[] args) {\n          A b1 = new A(); A b2 = new B(); A b3 = new C();\n          b1.test(); b2.test(); b3.test();\n      }\n  }\n\n    A. ABC\n    B. AAA\n   C. 编译报错\n   D. 运行时抛异常",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： ArithmeticException 属于 RuntimeException （非受检异常），子类\n 重写方法时可以声明抛出非受检异常而不报错。三次调用均发生动态绑定，分别\n 输出 A 、B 、C ，即 ABC 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "9. 下述代码的执行结果是（ ）。\n\n  class A { public void test() { System.out.print(\"A\"); } }\n  class B extends A {\n      public void test() throws ArithmeticException {\n  System.out.print(\"B\"); }\n  }\n  class C extends A {\n      public void test() { System.out.print(\"C\"); }\n      public static void main(String[] args) {\n          A b1 = new A(); A b2 = new B(); A b3 = new C();\n          b1.test(); b2.test(); b3.test();\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "ABC"
      },
      {
        "value": "B",
        "text": "AAA"
      },
      {
        "value": "C",
        "text": "编译报错"
      },
      {
        "value": "D",
        "text": "运行时抛异常"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-7-10",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "10",
    "kind": "选择题",
    "question": "10. 下述代码的执行结果是（ ）。\n\n  public class A {\n      void foo() throws Exception { System.out.println(\"A\"); throw\n  new Exception(); }\n  }\n\n  public class SubB extends A { void foo() {\n  System.out.println(\"B\"); } }\n  public class Test {\n      public static void main(String[] args) { A a = new SubB();\n  a.foo(); }\n  }\n\n    A. 没有输出，运行时抛异常\n    B. 编译报错\n   C. B\n   D. 先输出 A ，随后抛异常",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 异常检查在编译期依据引用的声明类型进行。a 的声明类型是 A ，而\n  A.foo() 声明抛出受检异常 Exception ，main 方法既未 try-catch 也未\n  throws Exception ，因此编译报错。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "10. 下述代码的执行结果是（ ）。\n\n  public class A {\n      void foo() throws Exception { System.out.println(\"A\"); throw\n  new Exception(); }\n  }\n\n  public class SubB extends A { void foo() {\n  System.out.println(\"B\"); } }\n  public class Test {\n      public static void main(String[] args) { A a = new SubB();\n  a.foo(); }\n  }",
    "options": [
      {
        "value": "A",
        "text": "没有输出，运行时抛异常"
      },
      {
        "value": "B",
        "text": "编译报错"
      },
      {
        "value": "C",
        "text": "B"
      },
      {
        "value": "D",
        "text": "先输出 A ，随后抛异常"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-1-7-11",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "11",
    "kind": "选择题",
    "question": "11. 给定以下代码，上面第 13 行插入哪个代码，能使 Three 类通过编译？（ ）\n\n  10. class One { public One foo() { return this; } }\n  11. class Two extends One { public One foo() { return this; } }\n  12. class Three extends Two {\n  13.     /* 此处插入代码 */\n  14. }\n\n    A. public void foo() {}\n    B. public Object foo() { return this; }\n   C. public Two foo() { return this; }\n   D. A、B、C 都不对",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： Java 5 起支持协变返回类型：子类重写父类方法时，返回类型可以是父类\n 返回类型的子类型。Two 是 One 的子类，故 public Two foo() { return\n  this; } 合法；A 返回 void 、B 返回父类 Object 均不兼容。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "11. 给定以下代码，上面第 13 行插入哪个代码，能使 Three 类通过编译？（ ）\n\n  10. class One { public One foo() { return this; } }\n  11. class Two extends One { public One foo() { return this; } }\n  12. class Three extends Two {\n  13.     /* 此处插入代码 */\n  14. }",
    "options": [
      {
        "value": "A",
        "text": "public void foo() {}"
      },
      {
        "value": "B",
        "text": "public Object foo() { return this; }"
      },
      {
        "value": "C",
        "text": "public Two foo() { return this; }"
      },
      {
        "value": "D",
        "text": "A、B、C 都不对"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-7-12",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "12",
    "kind": "选择题",
    "question": "12. 下述代码的执行结果是（ ）。\n\n  public class Test {\n      public static void test(String str) {\n          int check = 4;\n          if (check = str.length())\n              System.out.print(str.charAt(check -= 1) + \", \");\n          else System.out.print(str.charAt(0) + \", \");\n      }\n      public static void main(String[] args) { test(\"four\");\n  test(\"tee\"); test(\"to\"); }\n  }\n\n    A. r, t, t,\n    B. r, e, o,\n   C. 编译报错\n   D. 运行时抛异常",
    "answer": "C",
    "sourceAnswer": "C",
    "explanation": "C\n 解析： if (check = str.length()) 中使用的是赋值运算符 = 而非比较运算\n 符 == ，赋值表达式的值为 int 类型，而 Java 中 if 条件必须是 boolean 类\n 型，因此编译报错。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "12. 下述代码的执行结果是（ ）。\n\n  public class Test {\n      public static void test(String str) {\n          int check = 4;\n          if (check = str.length())\n              System.out.print(str.charAt(check -= 1) + \", \");\n          else System.out.print(str.charAt(0) + \", \");\n      }\n      public static void main(String[] args) { test(\"four\");\n  test(\"tee\"); test(\"to\"); }\n  }",
    "options": [
      {
        "value": "A",
        "text": "r, t, t,"
      },
      {
        "value": "B",
        "text": "r, e, o,"
      },
      {
        "value": "C",
        "text": "编译报错"
      },
      {
        "value": "D",
        "text": "运行时抛异常"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：C"
  },
  {
    "id": "exam-1-7-13",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "13",
    "kind": "选择题",
    "question": "13. 下述代码的执行结果是（ ）。\n\n  public class SuperCalc { public static int multiply(int a, int b)\n  { return a * b; } }\n  public class SubCalc extends SuperCalc {\n      public static int multiply(int a, int b) { return\n  SuperCalc.multiply(a, b) * a * b; }\n      public static void main(String[] args) {\n          SuperCalc sc = new SubCalc();\n  System.out.println(sc.multiply(2, 2));\n      }\n  }\n\n    A. 4\n    B. 16\n   C. 编译报错\n   D. 运行时抛异常",
    "answer": "A",
    "sourceAnswer": "A",
    "explanation": "A\n 解析： 静态方法不能被重写，只能被隐藏。通过引用调用静态方法时，在编译期\n 完全由引用的声明类型决定。sc 的声明类型为 SuperCalc ，因此调用\n  SuperCalc.multiply(2, 2) ，结果为 4 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "13. 下述代码的执行结果是（ ）。\n\n  public class SuperCalc { public static int multiply(int a, int b)\n  { return a * b; } }\n  public class SubCalc extends SuperCalc {\n      public static int multiply(int a, int b) { return\n  SuperCalc.multiply(a, b) * a * b; }\n      public static void main(String[] args) {\n          SuperCalc sc = new SubCalc();\n  System.out.println(sc.multiply(2, 2));\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "4"
      },
      {
        "value": "B",
        "text": "16"
      },
      {
        "value": "C",
        "text": "编译报错"
      },
      {
        "value": "D",
        "text": "运行时抛异常"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：A"
  },
  {
    "id": "exam-1-7-14",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "14",
    "kind": "选择题",
    "question": "14. 下述代码的执行结果是（ ）。\n\n  public class Animal { public String noise() { return \"peep\"; } }\n  public class Dog extends Animal { public String noise() { return\n  \"bark\"; } }\n  public class Cat extends Animal { public String noise() { return\n  \"meow\"; } }\n  public class Test {\n      public static void main(String[] args) {\n          Animal animal = new Dog(); Cat cat = (Cat) animal;\n  System.out.println(cat.noise());\n      }\n  }\n\n    A. 编译报错\n    B. bark\n   C. meow\n   D. 运行时抛异常",
    "answer": "D",
    "sourceAnswer": "D",
    "explanation": "D\n 解析： animal 编译期类型为 Animal ，强制向下转型为子类 Cat 可以通过编\n 译；但运行时 animal 实际指向 Dog 对象，Dog 与 Cat 无继承关系，运行时\n 抛出 ClassCastException 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "14. 下述代码的执行结果是（ ）。\n\n  public class Animal { public String noise() { return \"peep\"; } }\n  public class Dog extends Animal { public String noise() { return\n  \"bark\"; } }\n  public class Cat extends Animal { public String noise() { return\n  \"meow\"; } }\n  public class Test {\n      public static void main(String[] args) {\n          Animal animal = new Dog(); Cat cat = (Cat) animal;\n  System.out.println(cat.noise());\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "编译报错"
      },
      {
        "value": "B",
        "text": "bark"
      },
      {
        "value": "C",
        "text": "meow"
      },
      {
        "value": "D",
        "text": "运行时抛异常"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：D"
  },
  {
    "id": "exam-1-7-15",
    "source": "历年题库 1.7 2022   11  A    年 月 卷（15 题）",
    "number": "15",
    "kind": "选择题",
    "question": "15. 下述代码的执行结果是（ ）。\n\n  public class X {\n      static void m(int[] j) { j = new int[]{5, 6, 7}; }\n      public static void main(String[] args) {\n          int[] j = new int[1]; j[0] = 12;\n          m(j); System.out.println(j[0]);\n\n      }\n  }\n\n    A. 5\n    B. 12\n   C. 编译报错\n   D. 运行时抛异常",
    "answer": "B",
    "sourceAnswer": "B",
    "explanation": "B\n 解析： 数组引用按值传递。方法 m 内将形参副本 j 重新指向新数组 {5, 6,\n  7} ，不会改变 main 中实参 j 的指向，故 j[0] 仍为 12 。\n\n             120二、判断题（共  题）\n\n 说明：正确标记为 √，错误标记为 ×。对于涉及 Java 8 新特性变化或教材旧题口\n 径与 JLS 严格语义存在细微差异的题目，解析中均已明确注明。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "stem": "15. 下述代码的执行结果是（ ）。\n\n  public class X {\n      static void m(int[] j) { j = new int[]{5, 6, 7}; }\n      public static void main(String[] args) {\n          int[] j = new int[1]; j[0] = 12;\n          m(j); System.out.println(j[0]);\n\n      }\n  }",
    "options": [
      {
        "value": "A",
        "text": "5"
      },
      {
        "value": "B",
        "text": "12"
      },
      {
        "value": "C",
        "text": "编译报错"
      },
      {
        "value": "D",
        "text": "运行时抛异常"
      }
    ],
    "reference": "资料/exam-2018-2022.html#y2022-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：B"
  },
  {
    "id": "exam-2-1-1",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "1",
    "kind": "判断题",
    "question": "1. 接口中不能有数据成员。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 接口中可以定义数据成员，但它们默认且只能是 public static\n       final 修饰的常量，并必须显式初始化。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。接口可以有字段；字段隐式 public static final，引用所指对象不一定不可变。",
    "stem": "1. 接口中不能有数据成员。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-1-2",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "2",
    "kind": "判断题",
    "question": "2. Java 中抽象类不能创建对象。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 抽象类不能直接通过 new 抽象类() 实例化，必须由其非抽象子类继\n   承实现后才能创建对象（注：匿名内部类本质上是创建了隐式子类的对\n\n    象）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判。抽象类不能被直接实例化；匿名子类对象是具体子类对象，不是直接 new 抽象类本身。",
    "stem": "2. Java 中抽象类不能创建对象。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-1-3",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "3",
    "kind": "判断题",
    "question": "3. Java 中类和接口都只支持单一继承机制。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 类只支持单继承（一个类只能有一个直接父类），但接口支持多继承\n   （一个接口可以 extends 多个父接口）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。类单继承，接口可扩展多个接口。",
    "stem": "3. Java 中类和接口都只支持单一继承机制。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-1-4",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "4",
    "kind": "判断题",
    "question": "4. final 类可以派生子类。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： final 修饰的类是最终类（如 String ），不能被继承，无法派生\n\n   子类。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。final 类不能有子类。",
    "stem": "4. final 类可以派生子类。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-1-5",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "5",
    "kind": "判断题",
    "question": "5. 4 的类型是 long 。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 整型字面量默认为 int 类型；要表示 long 类型需加后缀 L 或 l\n   （如 4L ）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。字面量 4 是 int，不是 long。",
    "stem": "5. 4 的类型是 long 。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-1-6",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "6",
    "kind": "判断题",
    "question": "6. 私有方法不能被改写。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： private 方法仅在本类内部可见，子类无法继承它，即使子类定义\n   了同名同参方法，也只是新定义的方法而非重写。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。private 方法不被子类重写；同签名另行声明不构成覆盖。",
    "stem": "6. 私有方法不能被改写。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-1-7",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "7",
    "kind": "判断题",
    "question": "7. 0.5 的类型是 double 。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 浮点型字面量默认为 double 类型；要表示 float 类型需加后缀\n       f 或 F 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。0.5 为 double 字面量。",
    "stem": "7. 0.5 的类型是 double 。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-1-8",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "8",
    "kind": "判断题",
    "question": "8. 作为程序执行入口的 main 方法中可以使用任意的访问控制修饰符。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： 作为 JVM 启动入口的 main 方法必须声明为 public static void\n       main(String[] args) ，访问修饰符必须是 public 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。Java 21 普通启动入口不是任意访问权限；`String...` 是数组参数的可变参数写法。",
    "stem": "8. 作为程序执行入口的 main 方法中可以使用任意的访问控制修饰符。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-1-9",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "9",
    "kind": "判断题",
    "question": "9. Java 中构造器可以被继承。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 构造器不能被子类继承，子类只能通过 super(...) 调用父类构造\n\n   器。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。构造器不被继承，但可通过适当的 super 构造器调用完成初始化。",
    "stem": "9. Java 中构造器可以被继承。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-1-10",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "10",
    "kind": "判断题",
    "question": "10. 通过对象引用无法访问静态成员。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： 虽然推荐通过 类名.静态成员 访问，但 Java 语法允许通过对象引用\n   访问静态域和静态方法（甚至引用为 null 时也能访问）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。可用对象表达式访问可访问的静态成员；推荐使用类名。",
    "stem": "10. 通过对象引用无法访问静态成员。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-1-11",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "11",
    "kind": "判断题",
    "question": "11. 一个类只能实现一个接口。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 一个类可以用 implements 同时实现多个接口，接口名之间用逗号\n\n   分隔。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。类可实现多个接口。",
    "stem": "11. 一个类只能实现一个接口。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-1-12",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "12",
    "kind": "判断题",
    "question": "12. 数组对象的 length 域不允许被程序修改。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 数组创建后长度固定，其 length 是 public final int 常量域，\n   程序只能读取不能修改。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。数组 length 不能赋值；原解析把它叫“常量域”时勿误解成可用于编译期常量表达式的常量变量。",
    "stem": "12. 数组对象的 length 域不允许被程序修改。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-1-13",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "13",
    "kind": "判断题",
    "question": "13. Java 中任何类都有缺省的构造器。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 只有当类中没有显式定义任何构造器时，编译器才会自动生成一个\n   无参缺省构造器；一旦定义了带参构造器，系统不再自动生成无参构造器。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。显式定义构造器后不再自动提供默认构造器。",
    "stem": "13. Java 中任何类都有缺省的构造器。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-1-14",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "14",
    "kind": "判断题",
    "question": "14. 局部变量没有缺省值。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n   解析： 成员变量和数组元素会自动赋予默认值，但方法/代码块中的局部变\n   量没有默认值，使用前必须显式初始化。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。局部变量读取前须确定已赋值；可以先声明，再在后续语句中赋值。",
    "stem": "14. 局部变量没有缺省值。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-1-15",
    "source": "历年题库 2.1 2013   12    年  月试卷（15 题）",
    "number": "15",
    "kind": "判断题",
    "question": "15. 方法在被改写时，访问控制修饰符不能改变。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 子类重写父类方法时，访问权限可以扩大（如父类为 protected ，\n   子类改为 public ），只是不能缩小。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。重写时访问范围可扩大，但不能缩小。",
    "stem": "15. 方法在被改写时，访问控制修饰符不能改变。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2013-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-2-1",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "1",
    "kind": "判断题",
    "question": "1. 抽象方法必须定义在抽象类中，所以抽象类中的方法都是抽象方法。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 前半句正确（接口除外），但后半句错误：抽象类中既可以包含抽象\n   方法，也可以包含普通的具体方法，甚至可以一个抽象方法都没有。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。抽象类可以含具体方法；前半句还忽略接口中的抽象方法。",
    "stem": "1. 抽象方法必须定义在抽象类中，所以抽象类中的方法都是抽象方法。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-2-2",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "2",
    "kind": "判断题",
    "question": "2. 接口中只能定义常量和抽象方法。",
    "answer": "",
    "sourceAnswer": "√",
    "explanation": "√（按 Java 8 之前课程教材口径；Java 8+ 为 ×）\n   解析： 2015 年课程与教材基于 Java 8 之前规范，接口只允许定义 public\n       static final 常量和 public abstract 方法，原参考答案为 √。注：从\n      Java 8 起接口支持 default 和 static 方法，Java 9 起还支持 private\n   方法。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 旧口径／Java 21 ×。原题“只能”还漏掉嵌套类型，见高风险问题 1。",
    "stem": "2. 接口中只能定义常量和抽象方法。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√",
    "dispute": "文件答案为 √。复核：√ 旧口径／Java 21 ×。原题“只能”还漏掉嵌套类型，见高风险问题 1。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-2-3",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "3",
    "kind": "判断题",
    "question": "3. 一个类中如果没有定义构造器，那么这个类就没有构造器。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 若类未显式定义任何构造器，编译器会自动为其提供一个无参缺省\n\n   构造器。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用，指普通类。没有显式构造器时通常有默认构造器；匿名类构造器机制另行规定。",
    "stem": "3. 一个类中如果没有定义构造器，那么这个类就没有构造器。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-2-4",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "4",
    "kind": "判断题",
    "question": "4. static 关键字可以修饰成员变量，也可以修饰局部变量。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： static 只能修饰类成员（成员变量、方法、初始化块、内部类），\n   不能修饰局部变量。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。static 不修饰普通局部变量；原解析称 static 类为“内部类”不严谨，静态嵌套类不是狭义 inner class。",
    "stem": "4. static 关键字可以修饰成员变量，也可以修饰局部变量。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-2-5",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "5",
    "kind": "判断题",
    "question": "5. Java 配置环境变量 path 的目的是为了可以查找到 .class 文件。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： PATH 用于定位 javac 、java 等可执行程序；用于查找 .class\n   字节码文件的环境变量是 CLASSPATH 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。PATH 用于查找可执行命令；类路径可通过 CLASSPATH、`-cp` 等指定。",
    "stem": "5. Java 配置环境变量 path 的目的是为了可以查找到 .class 文件。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-2-6",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "6",
    "kind": "判断题",
    "question": "6. 一个实例对象只能被一个变量引用。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 同一个堆中对象可以被多个引用变量同时指向（别名引用）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。一个对象可由多个引用变量指向。",
    "stem": "6. 一个实例对象只能被一个变量引用。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-2-7",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "7",
    "kind": "判断题",
    "question": "7. 子类中改写父类的方法需要和父类被改写的方法具有相同的方法名、参数列表\n  以及返回值类型。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： 自 Java 5 引入协变返回类型后，子类重写方法的返回类型可以是父\n   类方法返回类型的子类型，不必完全相同（注：若返回基本类型或 void\n    则必须相同）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。重写允许协变返回类型。",
    "stem": "7. 子类中改写父类的方法需要和父类被改写的方法具有相同的方法名、参数列表\n  以及返回值类型。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-2-8",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "8",
    "kind": "判断题",
    "question": "8. 构造器不是方法，不能名复用。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 构造器虽然不是普通成员方法，但完全支持重载（名复用），一个类\n   可以定义多个参数列表不同的构造器。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。构造器不是方法，但可以重载。",
    "stem": "8. 构造器不是方法，不能名复用。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-2-9",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "9",
    "kind": "判断题",
    "question": "9. Android 技术由 Google 公司创立。",
    "answer": "",
    "sourceAnswer": "√",
    "explanation": "√\n   解析： 按课程教材及 2015 年参考答案口径判为 √（由 Google 主导推出并\n    发展）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判，历史表述有争议。Google 主导发布和发展 Android；“创立”是否指最早起源需明确。",
    "stem": "9. Android 技术由 Google 公司创立。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√",
    "dispute": "文件答案为 √。复核：√ 意图可判，历史表述有争议。Google 主导发布和发展 Android；“创立”是否指最早起源需明确。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-2-10",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "10",
    "kind": "判断题",
    "question": "10. I 为接口，由于不能用 I 创建对象，因此也不能利用 new I[10] 创建数组对\n  象。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： new I[10] 创建的是一个可存放 10 个 I 类型引用的数组对象（每\n   个元素初始化为 null ），并非实例化接口 I ，因此完全合法。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。`new I[10]` 创建引用数组，不创建接口实例。",
    "stem": "10. I 为接口，由于不能用 I 创建对象，因此也不能利用 new I[10] 创建数组对\n  象。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-2-11",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "11",
    "kind": "判断题",
    "question": "11. 基本数据类型的局部变量没有缺省值，但引用数据类型的局部变量有缺省值。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 无论基本类型还是引用类型，局部变量一律没有缺省值，使用前都\n\n   必须显式赋值。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。无论基本类型或引用类型，局部变量都没有自动默认值。",
    "stem": "11. 基本数据类型的局部变量没有缺省值，但引用数据类型的局部变量有缺省值。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-2-12",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "12",
    "kind": "判断题",
    "question": "12. 接口中的方法都是 final 的。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 接口中的抽象方法需要由实现类重写，不能是 final （abstract\n   与 final 互斥）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。接口方法不能一概为 final；现代接口还有不同种类的方法。",
    "stem": "12. 接口中的方法都是 final 的。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-2-13",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "13",
    "kind": "判断题",
    "question": "13. 在 Java 中，子类可以改写父类中的任意方法。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 父类的 private 方法、final 方法和 static 方法均不能被子类\n\n   重写。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。private、final 和 static 方法都不能按普通实例方法被重写。",
    "stem": "13. 在 Java 中，子类可以改写父类中的任意方法。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-2-14",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "14",
    "kind": "判断题",
    "question": "14. 抽象类不能定义引用。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 抽象类不能直接实例化，但完全可以声明其类型的引用变量，用于\n\n   指向具体子类的对象以实现多态。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。可声明抽象类类型的引用。",
    "stem": "14. 抽象类不能定义引用。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-2-15",
    "source": "历年题库 2.2 2015     年试卷（15 题）",
    "number": "15",
    "kind": "判断题",
    "question": "15. Java 中没有缺省的访问控制修饰符。",
    "answer": "",
    "sourceAnswer": "×",
    "explanation": "×（2015 原答案） / √（见《答案订正》）\n   解析： Java 存在“缺省（包级别）”这一访问控制权限，但该权限没有对应的\n   关键字修饰符（即不写 public / protected / private ）。2015 年参考答案\n    按“存在缺省访问权限”判 ×；而《java往年试卷答案订正.doc》中则按“不存\n   在缺省访问修饰符关键字”将类似表述订正为 √。考试遇到此题需注意区分\n    “权限”与“修饰符关键字”。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "×／√ 存在原资料列明的口径冲突。存在默认包访问权限，但没有一个名为 default 的访问修饰关键字；要明确问“权限”还是“关键字”。",
    "stem": "15. Java 中没有缺省的访问控制修饰符。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2015-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×",
    "dispute": "文件答案为 ×。复核：×／√ 存在原资料列明的口径冲突。存在默认包访问权限，但没有一个名为 default 的访问修饰关键字；要明确问“权限”还是“关键字”。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-3-1",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "1",
    "kind": "判断题",
    "question": "1. Java 的 int 类型所占字节由具体软硬件环境决定。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： Java 具有平台无关性，所有基本数据类型的长度严格固定，int 恒\n   占 4 字节（32 位）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。int 规定为 32 位。原解析称“所有基本类型长度严格固定”不宜推广到 boolean 的实际存储大小。",
    "stem": "1. Java 的 int 类型所占字节由具体软硬件环境决定。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-3-2",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "2",
    "kind": "判断题",
    "question": "2. Java 语言的形参唯一可用的修饰符是 final 。",
    "answer": "",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 方法或构造器的形式参数只能使用 final 修饰符，不能使用访问控\n   制符或 static 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判／字面不严谨。若包含注解则 final 并非唯一变量修饰符，见高风险问题 2。",
    "stem": "2. Java 语言的形参唯一可用的修饰符是 final 。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√",
    "dispute": "文件答案为 √。复核：√ 意图可判／字面不严谨。若包含注解则 final 并非唯一变量修饰符，见高风险问题 2。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-3-3",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "3",
    "kind": "判断题",
    "question": "3. 在局部变量中，如果没有给定初始值，Java 会按照默认值进行赋值。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 局部变量不会获得默认值，未初始化就读取会导致编译错误。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。局部变量不会自动初始化。",
    "stem": "3. 在局部变量中，如果没有给定初始值，Java 会按照默认值进行赋值。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-3-4",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "4",
    "kind": "判断题",
    "question": "4. Java 程序里，可以将一个数组赋给一个类型为 Object 的变量。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n   解析： Java 中所有数组（包括基本类型数组和引用类型数组）都是对象，\n   其直接父类为 Object ，故可向上转型赋给 Object 变量。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。任何数组对象都可赋给 Object 引用。",
    "stem": "4. Java 程序里，可以将一个数组赋给一个类型为 Object 的变量。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-3-5",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "5",
    "kind": "判断题",
    "question": "5. 在类型转换中有些类型转换是不允许的，如 boolean 不能转换为 int 型。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n   解析： Java 中 boolean 与任何数值类型之间都不能进行隐式或显式强制\n   转换。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。boolean 与数值类型不能通过 Java 内建数值转换互转。",
    "stem": "5. 在类型转换中有些类型转换是不允许的，如 boolean 不能转换为 int 型。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-3-6",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "6",
    "kind": "判断题",
    "question": "6. null instanceof Object 语句的返回结果总是 false 。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： null 不是任何类的实例，故 instanceof 结果恒为 false 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判。`null instanceof Object` 表达式为 false；把它单独称作可执行“语句”不严格。",
    "stem": "6. null instanceof Object 语句的返回结果总是 false 。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-3-7",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "7",
    "kind": "判断题",
    "question": "7. Java 源文件中最多只能有一个 public 类，所以编译后只能生成一个 .class\n  文件。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 前半句正确，但一个 .java 源文件可以包含多个非 public 类、\n   内部类或接口，编译后会为每个类/接口分别生成一个 .class 文件。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用，但前半解释过宽。一源文件可产生多个 class 文件；public 顶层类通常受文件名限制，public 嵌套类不在“最多一个 public 类”的简单说法内。",
    "stem": "7. Java 源文件中最多只能有一个 public 类，所以编译后只能生成一个 .class\n  文件。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-3-8",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "8",
    "kind": "判断题",
    "question": "8. 子类中如果使用 super() 调用超类构造器，必须是子类构造器的第一条语句。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： super(...) 或 this(...) 只能出现在构造器的第一条语句位\n   置，且二者不能同时出现。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用，限 Java 21。显式 super 构造器调用必须是该构造器第一条语句。",
    "stem": "8. 子类中如果使用 super() 调用超类构造器，必须是子类构造器的第一条语句。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-3-9",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "9",
    "kind": "判断题",
    "question": "9. 如果超类没有无参构造器，则子类必须至少提供一个构造器。",
    "answer": "",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 若子类不写构造器，编译器生成的默认无参构造器会隐式调用\n       super() ，而超类无无参构造器会导致编译失败；因此子类必须显式定义\n   构造器并调用超类的带参构造器。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判，不宜按原解析绝对化。匿名子类反例见高风险问题 3。",
    "stem": "9. 如果超类没有无参构造器，则子类必须至少提供一个构造器。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√",
    "dispute": "文件答案为 √。复核：√ 意图可判，不宜按原解析绝对化。匿名子类反例见高风险问题 3。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-3-10",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "10",
    "kind": "判断题",
    "question": "10. 子类重写超类的方法抛出的异常只可以列出比其超类更少或更具体的类型（子\n  类型）。",
    "answer": "",
    "sourceAnswer": "√",
    "explanation": "√（针对受检异常）\n   解析： 对受检异常（Checked Exception）而言，子类重写方法的 throws\n   列表只能是父类对应方法异常集合的子集或子类型（非受检异常\n       RuntimeException 与 Error 不受此限制）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 仅限受检异常／字面应判 ×。非受检异常可新增，见高风险问题 4。",
    "stem": "10. 子类重写超类的方法抛出的异常只可以列出比其超类更少或更具体的类型（子\n  类型）。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√",
    "dispute": "文件答案为 √。复核：√ 仅限受检异常／字面应判 ×。非受检异常可新增，见高风险问题 4。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-3-11",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "11",
    "kind": "判断题",
    "question": "11. 如果一个方法会抛出异常，必须用 try-catch 语句进行处理。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 除了用 try-catch 捕获处理外，还可以通过 throws 将受检异常\n   继续向上抛出给调用者处理；非受检异常则既可不捕获也可不声明。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。受检异常可声明向上传播，非受检异常不强制捕获或声明。",
    "stem": "11. 如果一个方法会抛出异常，必须用 try-catch 语句进行处理。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-3-12",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "12",
    "kind": "判断题",
    "question": "12. 在 Java 语言中，十六进制整型常量是以数字字符 0x 开头进行表示的。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n   解析： Java 中十六进制整型字面量以 0x 或 0X 开头。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。十六进制整数字面量前缀为 0x 或 0X。",
    "stem": "12. 在 Java 语言中，十六进制整型常量是以数字字符 0x 开头进行表示的。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-3-13",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "13",
    "kind": "判断题",
    "question": "13. 在 Java 语言中，利用对象引用作为实参调用 System.out.println 方法可以\n  得到该对象的字符串表示。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： System.out.println(Object x) 内部调用\n       String.valueOf(x) ，若 x 非空则调用 x.toString() ，若为 null 则\n   输出 \"null\" 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判。以 Object 重载和可正常执行的 toString 为例；null 会输出 `null`。",
    "stem": "13. 在 Java 语言中，利用对象引用作为实参调用 System.out.println 方法可以\n  得到该对象的字符串表示。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-3-14",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "14",
    "kind": "判断题",
    "question": "14. 一个源文件中最多只能有一个 main 方法。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 一个源文件可以包含多个类，每个类都可以各自拥有一个 main 方\n   法，运行时通过 java 类名 指定执行哪一个。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。不同类可以各自有 main 方法。",
    "stem": "14. 一个源文件中最多只能有一个 main 方法。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-3-15",
    "source": "历年题库 2.3 2016     年试卷（15 题）",
    "number": "15",
    "kind": "判断题",
    "question": "15. 实现接口的类可以有非静态域，也可以有静态方法。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 接口本身不限制实现类定义自己的实例域、静态域、实例方法或静\n\n   态方法。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。实现类可以有实例字段和静态方法。",
    "stem": "15. 实现接口的类可以有非静态域，也可以有静态方法。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2016-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-4-1",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "1",
    "kind": "判断题",
    "question": "1. 因为抽象的类不能实例化，故抽象的类中不能有构造器。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 抽象类可以有构造器（若未显式定义，编译器也会生成默认无参构\n   造器），用于在创建子类对象时通过 super(...) 初始化抽象类自身定义的\n   成员变量。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。抽象类可以定义构造器，供构造子类对象时调用。",
    "stem": "1. 因为抽象的类不能实例化，故抽象的类中不能有构造器。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-4-2",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "2",
    "kind": "判断题",
    "question": "2. 父类中的 final 方法不能被子类改写。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： final 修饰方法的核心作用就是禁止子类重写该方法。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。可继承的 final 方法不能重写。",
    "stem": "2. 父类中的 final 方法不能被子类改写。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-4-3",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "3",
    "kind": "判断题",
    "question": "3. 如果一个类声明实现某个接口，就必须给出该接口的所有方法的具体实现。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 如果该实现类本身被声明为 abstract （抽象类），它可以只实现部\n   分方法甚至不实现任何方法，将剩余抽象方法留给子类实现。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。抽象实现类可暂不实现所有抽象方法；接口还可能有 default/static/private 方法。",
    "stem": "3. 如果一个类声明实现某个接口，就必须给出该接口的所有方法的具体实现。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-4-4",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "4",
    "kind": "判断题",
    "question": "4. 表达式 3.0 + 2 的类型是 double 。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 3.0 是 double 型，2 是 int 型，运算时 int 自动提升为\n       double ，结果为 double 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。3.0 + 2 的表达式类型为 double。",
    "stem": "4. 表达式 3.0 + 2 的类型是 double 。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-4-5",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "5",
    "kind": "判断题",
    "question": "5. 接口中可以声明非静态的属性（域）。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 接口中所有域均隐含为 public static final ，不能声明非静态实\n   例域。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。接口字段隐式 static。",
    "stem": "5. 接口中可以声明非静态的属性（域）。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-4-6",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "6",
    "kind": "判断题",
    "question": "6. 当且 X 是一个接口，Y 是一个类时，\"X extends Y\" 是正确的。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 接口只能继承接口（interface X extends Y 中 Y 必须是接\n    口），不能继承类。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。接口不能扩展类；PDF 原题“当且”疑似文字错误，不影响该规则。",
    "stem": "6. 当且 X 是一个接口，Y 是一个类时，\"X extends Y\" 是正确的。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-4-7",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "7",
    "kind": "判断题",
    "question": "7. 异常处理时，应先捕获父类异常，再捕获子类异常。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 恰好相反，必须先 catch 子类异常，再 catch 父类异常，否则子\n   类异常的 catch 块永远不可达，导致编译报错。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。同一 try 的多个 catch 若同时覆盖父子类，子类捕获应在父类之前。",
    "stem": "7. 异常处理时，应先捕获父类异常，再捕获子类异常。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-4-8",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "8",
    "kind": "判断题",
    "question": "8. 既然调用线程对象 start() 方法时会执行 run() 方法，我们也可以直接调用\n  线程对象的 run() 方法来实现多线程功能。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 直接调用 run() 只是在当前线程中执行普通方法调用，不会启动新\n   线程；只有调用 start() 才能真正创建并调度新线程。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。直接调用 run 不会启动新线程。",
    "stem": "8. 既然调用线程对象 start() 方法时会执行 run() 方法，我们也可以直接调用\n  线程对象的 run() 方法来实现多线程功能。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-4-9",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "9",
    "kind": "判断题",
    "question": "9. Java 内部的符号编码是 Unicode 码。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n   解析： Java 内部字符统一采用 Unicode 编码。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判。Java 字符表示基于 Unicode/UTF-16 码元，不能据此说所有字符固定占 16 位。",
    "stem": "9. Java 内部的符号编码是 Unicode 码。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-4-10",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "10",
    "kind": "判断题",
    "question": "10. protected 修饰的成员变量，只能被自身或同一个包中的类访问。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： 遗漏了“不同包中的子类”。protected 成员可被本类、同包其他类\n   以及不同包中的子类访问。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。跨包子类在特定限制下也可以访问 protected 成员。",
    "stem": "10. protected 修饰的成员变量，只能被自身或同一个包中的类访问。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-4-11",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "11",
    "kind": "判断题",
    "question": "11. Java 方法重载（方法名复用）不受方法返回值的限制。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 方法重载只看方法名相同且参数列表（个数、类型、顺序）不同，\n   返回类型可以相同也可以不同（但仅返回类型不同不能构成重载）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判。合法重载可有相同或不同返回类型；只改返回类型不能构成重载。",
    "stem": "11. Java 方法重载（方法名复用）不受方法返回值的限制。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-4-12",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "12",
    "kind": "判断题",
    "question": "12. Java 语言中，只要某个对象不是 null ，都可以调用该对象 toString() 方\n  法。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n   解析： Java 中所有类都直接或间接继承自 Object 类（数组亦然），因此\n   任何非 null 对象都继承有 public String toString() 方法。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判。非 null 对象通常可调用继承的 public toString；可调用不保证调用一定正常返回。",
    "stem": "12. Java 语言中，只要某个对象不是 null ，都可以调用该对象 toString() 方\n  法。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-4-13",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "13",
    "kind": "判断题",
    "question": "13. 异常处理时，必须要有 finally 程序块。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： try 可以只搭配 catch （try-catch ），也可以只搭配 finally\n      （try-finally ），finally 并非必须。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。异常处理并非一定需要 finally。",
    "stem": "13. 异常处理时，必须要有 finally 程序块。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-4-14",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "14",
    "kind": "判断题",
    "question": "14. 创建二维数组时，其第二个维度的大小可以不固定。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n   解析： Java 的二维数组本质是“数组的数组”，支持不规则数组（锯齿数\n    组），如 int[][] a = new int[3][]; 后再为每行分配不同长度。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。二维数组是数组的数组，可各行不同长度或为 null。",
    "stem": "14. 创建二维数组时，其第二个维度的大小可以不固定。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-4-15",
    "source": "历年题库 2.4 2017     年试卷（15 题）",
    "number": "15",
    "kind": "判断题",
    "question": "15. Java 语言中，Exception 类是 Error 类的子类。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： Exception 和 Error 是平级关系，它们都是 Throwable 的直接\n   子类。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。Exception 与 Error 都直接继承 Throwable。",
    "stem": "15. Java 语言中，Exception 类是 Error 类的子类。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2017-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-5-1",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "1",
    "kind": "判断题",
    "question": "1. Java 中一个类只能实现一个接口。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 一个类可以通过 implements 同时实现多个接口。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。类可以实现多个接口。",
    "stem": "1. Java 中一个类只能实现一个接口。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-5-2",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "2",
    "kind": "判断题",
    "question": "2. 方法在被改写时，其 throws 子句中的异常类型和数目都不能改变。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 子类重写方法时，声明抛出的受检异常可以比父类更少、更具体\n   （子类），甚至不抛出任何异常。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。重写时受检异常声明可缩小或省略。",
    "stem": "2. 方法在被改写时，其 throws 子句中的异常类型和数目都不能改变。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-5-3",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "3",
    "kind": "判断题",
    "question": "3. final 变量必须在声明的同时进行初始化。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： Java 支持“空白 final ”（blank final）：局部变量可在首次使用前赋\n   值；实例 final 域可在实例初始化块或构造器中初始化；静态 final 域\n   可在静态初始化块中初始化。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。blank final 可在满足确定赋值规则的后续位置赋值。",
    "stem": "3. final 变量必须在声明的同时进行初始化。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-5-4",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "4",
    "kind": "判断题",
    "question": "4. super(1, 2); 是对超类方法的调用。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： super(1, 2); 是对超类带参构造器的调用；调用超类方法应写作\n      super.方法名(...) 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。super(...) 调用构造器，而不是普通方法。",
    "stem": "4. super(1, 2); 是对超类方法的调用。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-5-5",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "5",
    "kind": "判断题",
    "question": "5. 如果 A 是 B 的子类，则 A[] 是 B[] 的子类型。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n   解析： Java 中的数组是协变的（covariant）：若 A 是 B 的子类型，则\n       A[] 是 B[] 的子类型，可以将 A[] 赋给 B[] 引用。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。引用类型数组协变，A 为 B 子类型时 A[] 亦为 B[] 子类型。",
    "stem": "5. 如果 A 是 B 的子类，则 A[] 是 B[] 的子类型。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-5-6",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "6",
    "kind": "判断题",
    "question": "6. 私有方法不能被改写。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： private 方法对子类不可见，不能被继承或改写。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。private 方法不能被重写。",
    "stem": "6. 私有方法不能被改写。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-5-7",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "7",
    "kind": "判断题",
    "question": "7. 静态方法不能被改写。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 静态方法属于类而非实例，不参与动态绑定，不能被改写（子类定\n   义同名同参静态方法属于隐藏）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。静态方法可隐藏而非实例重写。",
    "stem": "7. 静态方法不能被改写。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-5-8",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "8",
    "kind": "判断题",
    "question": "8. 用 Runnable 接口实现类所创建的对象是线程。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： Runnable 实现类的对象只是一个可执行任务，不是线程对象，必\n   须传入 new Thread(runnable) 才能创建线程对象。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 意图可判。普通 Runnable 实例通常是任务，未必是线程对象；但 Thread 自身实现 Runnable，原解析“一律不是线程对象”过度概括。",
    "stem": "8. 用 Runnable 接口实现类所创建的对象是线程。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-5-9",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "9",
    "kind": "判断题",
    "question": "9. 静态方法可以被隐藏。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 子类定义与父类签名相同的 static 方法时，父类静态方法会被隐\n   藏，调用哪个版本取决于引用的声明类型。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。符合规则的同签名子类静态方法隐藏父类静态方法。",
    "stem": "9. 静态方法可以被隐藏。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-5-10",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "10",
    "kind": "判断题",
    "question": "10. 构造器中可以调用本类中的其他构造器。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 可在构造器的第一条语句中使用 this(实参列表) 调用本类的其他重\n   载构造器。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用，限 Java 21。可用 this(...) 委托本类另一构造器，必须满足构造器调用位置和不能循环委托等规则。",
    "stem": "10. 构造器中可以调用本类中的其他构造器。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-5-11",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "11",
    "kind": "判断题",
    "question": "11. 抽象类不能派生子类。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 抽象类存在的目的正是为了被子类继承扩展。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。抽象类可有子类。",
    "stem": "11. 抽象类不能派生子类。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-5-12",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "12",
    "kind": "判断题",
    "question": "12. 静态方法中不能出现 this 引用。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 静态方法属于类，调用时可能不存在任何对象实例，因此方法体内\n   不能使用 this （也不能使用 super ）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判。静态方法自身没有当前 this；方法体中局部或匿名类的实例上下文另有规则。",
    "stem": "12. 静态方法中不能出现 this 引用。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-5-13",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "13",
    "kind": "判断题",
    "question": "13. public 方法在被改写时，访问控制修饰符不能改变。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 重写时访问权限不能缩小，而 public 已经是最高访问权限，因此\n   只能保持 public 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。重写 public 实例方法仍需 public。",
    "stem": "13. public 方法在被改写时，访问控制修饰符不能改变。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-5-14",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "14",
    "kind": "判断题",
    "question": "14. 定义方法时，参数的数目必须确定下来。",
    "answer": "",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： Java 5 起支持可变参数列表（如 void f(int... x) ），允许在调\n   用时传入任意个数的同类型实参。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 不宜强判。定义时形参个数与调用时实参个数不同，见高风险问题 5。",
    "stem": "14. 定义方法时，参数的数目必须确定下来。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×",
    "dispute": "文件答案为 ×。复核：× 不宜强判。定义时形参个数与调用时实参个数不同，见高风险问题 5。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-5-15",
    "source": "历年题库 2.5 2018     年试卷（15 题）",
    "number": "15",
    "kind": "判断题",
    "question": "15. final 类的所有方法隐含地成为 final 。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： final 类不能被继承，因此其所有方法天然无法被子类改写，等效\n   于隐含 final 。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判。在不能被子类重写的效果上相近，但不是所有声明都自动带有反射可见的 final 标志。",
    "stem": "15. final 类的所有方法隐含地成为 final 。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2018-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-6-1",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "1",
    "kind": "判断题",
    "question": "1. private 修饰的成员变量可以在本类或其本包中子类中使用。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： private 成员仅限本类内部访问，即使是同一包中的子类也无法直\n   接访问。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。同包子类不能仅因同包而直接访问父类 private 字段；嵌套类访问情况另有规则。",
    "stem": "1. private 修饰的成员变量可以在本类或其本包中子类中使用。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-6-2",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "2",
    "kind": "判断题",
    "question": "2. Java 类只能继承一个父类，但可以同时实现多个接口。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n   解析： Java 采用“类单继承、接口多实现”机制。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。普通类至多一个直接父类，可以实现多个接口；Object 无直接父类。",
    "stem": "2. Java 类只能继承一个父类，但可以同时实现多个接口。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-6-3",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "3",
    "kind": "判断题",
    "question": "3. static 修饰的成员变量可以不经过实例化直接通过类名引用。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 静态变量（类变量）随类加载而存在，可直接通过 类名.变量名 访\n   问。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判。可访问的静态字段可通过类名访问，不需要创建类的实例。",
    "stem": "3. static 修饰的成员变量可以不经过实例化直接通过类名引用。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-6-4",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "4",
    "kind": "判断题",
    "question": "4. static 不可以和 abstract 修饰符同时使用。",
    "answer": "",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 抽象方法没有实现体，需要子类通过动态绑定重写；而静态方法属\n   于类且不可重写，两者不能同时修饰方法（注：静态内部类可以是\n       abstract 的，但在本科期末题中本题专指方法修饰符冲突，判 √）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 不宜按原文强判。两修饰符同用于方法非法，但 static abstract 成员类合法，见高风险问题 6。",
    "stem": "4. static 不可以和 abstract 修饰符同时使用。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√",
    "dispute": "文件答案为 √。复核：√ 不宜按原文强判。两修饰符同用于方法非法，但 static abstract 成员类合法，见高风险问题 6。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-6-5",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "5",
    "kind": "判断题",
    "question": "5. 子类必须通过 super 关键字调用父类的构造函数。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 若父类存在无参构造器，子类构造器可以不显式写 super() ，编译\n   器会自动隐式插入对父类无参构造器的调用。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 意图可判。子类源码不一定显式写 super，可有隐式调用；匿名类构造机制也不同。",
    "stem": "5. 子类必须通过 super 关键字调用父类的构造函数。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-6-6",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "6",
    "kind": "判断题",
    "question": "6. 一个 Java 源程序编译后可能产生几个字节码文件。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 源文件中每定义一个类（含内部类、匿名类）或接口，编译后都会\n   生成一个独立的 .class 文件。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。一个源文件可能生成多个 class 文件。",
    "stem": "6. 一个 Java 源程序编译后可能产生几个字节码文件。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-6-7",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "7",
    "kind": "判断题",
    "question": "7. Java 中，构造方法可以有返回值。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 构造器不能声明返回类型（连 void 也不能写），也不能通过\n       return 值; 返回数值（注：允许写无值 return; 提前退出构造器）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。构造器不声明返回类型；允许不带值的 return。",
    "stem": "7. Java 中，构造方法可以有返回值。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-6-8",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "8",
    "kind": "判断题",
    "question": "8. 用 abstract 修饰的类称为抽象类，它不能实例化。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 抽象类不能用 new 直接创建本类实例。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判。抽象类不能直接实例化，子类对象可包含其父类部分。",
    "stem": "8. 用 abstract 修饰的类称为抽象类，它不能实例化。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-6-9",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "9",
    "kind": "判断题",
    "question": "9. 每个类中，必须有 main 方法，否则程序无法运行。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： 一个 Java 应用程序只需在作为启动入口的主类中包含 main 方法即\n   可，其他辅助类不需要 main 方法。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。辅助类不需要 main；运行入口另按具体启动方式确定。",
    "stem": "9. 每个类中，必须有 main 方法，否则程序无法运行。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-6-10",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "10",
    "kind": "判断题",
    "question": "10. 实现接口时，需对接口中的所有方法都要实现。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 只有非抽象类实现接口时才必须实现全部抽象方法；若实现类是抽\n   象类，则可以只实现部分或不实现。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。抽象实现类不必实现全部抽象方法；具体类也可继承已有实现。",
    "stem": "10. 实现接口时，需对接口中的所有方法都要实现。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-6-11",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "11",
    "kind": "判断题",
    "question": "11. 局部变量在使用之前无需初始化，因为有该变量类型的默认值。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 局部变量没有默认值，使用前必须显式初始化。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。局部变量没有默认值。",
    "stem": "11. 局部变量在使用之前无需初始化，因为有该变量类型的默认值。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-6-12",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "12",
    "kind": "判断题",
    "question": "12. for 语句中定义的变量，当 for 语句执行完时，该变量就消亡了。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 在 for (int i = 0; ...) 初始化部分声明的循环变量，其作用域\n   仅限于该 for 语句块内，循环结束后即超出作用域失效。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判。for 初始化声明的局部变量在循环语句外不可按名称访问；“作用域结束”不应直接等同于运行时存储立刻消亡，捕获值等仍可能存在。",
    "stem": "12. for 语句中定义的变量，当 for 语句执行完时，该变量就消亡了。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-6-13",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "13",
    "kind": "判断题",
    "question": "13. 声明一个类时，必须用 public 修饰符。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 顶层类可以不写 public ，此时具有默认（包级别）访问权限。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。顶层类可以不写 public。",
    "stem": "13. 声明一个类时，必须用 public 修饰符。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-6-14",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "14",
    "kind": "判断题",
    "question": "14. 一个 Java 源程序可以包含多个 class 类。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 一个 .java 文件中可以定义多个类，但最多只能有一个 public\n   顶层类，且其类名必须与文件名一致。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。一个源文件可以有多个类；普通文件名规则主要约束 public 顶层类型。",
    "stem": "14. 一个 Java 源程序可以包含多个 class 类。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-6-15",
    "source": "历年题库 2.6 2020     年试卷（15 题）",
    "number": "15",
    "kind": "判断题",
    "question": "15. 编译过程中出现的问题称为异常。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： 编译过程中出现的是编译错误（语法/类型错误）；异常\n    （Exception）是指程序在运行期间发生的不正常事件。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。编译错误与程序运行时抛出的异常不是同一个概念。",
    "stem": "15. 编译过程中出现的问题称为异常。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2020-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-7-1",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "1",
    "kind": "判断题",
    "question": "1. 在 Java 中，类的单一继承机制指的是，任何类只能派生一个子类。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： 单一继承指的是“每个子类只能有一个直接父类”，而不是“一个父类\n   只能有一个子类”；一个父类可以派生任意多个子类。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。单继承限制直接父类数量，不限制派生子类数量。",
    "stem": "1. 在 Java 中，类的单一继承机制指的是，任何类只能派生一个子类。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-7-2",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "2",
    "kind": "判断题",
    "question": "2. 方法在被改写时，参数的数目不能改变。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 方法重写要求方法名和参数列表（个数、类型、顺序）完全一致；\n\n   若参数数目改变则变成方法重载。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用，按普通非泛型重写入门规则。改变参数数量不会重写该方法。",
    "stem": "2. 方法在被改写时，参数的数目不能改变。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-7-3",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "3",
    "kind": "判断题",
    "question": "3. 在名复用的方法之间，参数的数目既可以相同，也可以不同。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n   解析： 方法重载（名复用）只要参数列表不同即可——参数数目可以不\n   同，数目相同时只要对应位置参数类型不同也构成重载。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。重载可同参数个数而类型不同，也可参数个数不同。",
    "stem": "3. 在名复用的方法之间，参数的数目既可以相同，也可以不同。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-7-4",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "4",
    "kind": "判断题",
    "question": "4. 对于任何非抽象类，都可以利用无参构造器创建其对象。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 如果一个非抽象类显式定义了带参构造器而未定义无参构造器，或\n   者将无参构造器声明为 private ，外部就无法用无参构造器创建对象。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。具体类可以没有无参构造器或无权访问它。",
    "stem": "4. 对于任何非抽象类，都可以利用无参构造器创建其对象。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-7-5",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "5",
    "kind": "判断题",
    "question": "5. 自定义异常必须是检测异常（也称为受检查异常）。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 自定义异常既可以继承 Exception （受检异常），也可以继承\n       RuntimeException （非受检异常）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。可以自定义 RuntimeException 子类。",
    "stem": "5. 自定义异常必须是检测异常（也称为受检查异常）。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-7-6",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "6",
    "kind": "判断题",
    "question": "6. Java 是跨平台语言，因此 J2ME 程序可以在 J2EE 上运行。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 跨平台指同一套符合规范的字节码可在不同操作系统的 JVM 上运\n   行；但 J2ME（嵌入式/移动版）与 J2EE（企业版）的类库 API 体系不同，\n   二者程序并不直接通用。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 意图可判。跨平台不保证不同 Java 平台 API 彼此兼容；特定程序、库和适配层条件下仍有可能运行。",
    "stem": "6. Java 是跨平台语言，因此 J2ME 程序可以在 J2EE 上运行。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-7-7",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "7",
    "kind": "判断题",
    "question": "7. 局部变量只能是基本数据类型，而不能是引用数据类型。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 局部变量既可以是基本数据类型，也可以是类、接口、数组等引用\n\n   数据类型。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。局部变量也可以是引用类型。",
    "stem": "7. 局部变量只能是基本数据类型，而不能是引用数据类型。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-7-8",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "8",
    "kind": "判断题",
    "question": "8. 在 Java 中，线程是线程类的对象；反过来，用线程类创建的对象就是线程。",
    "answer": "",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： 按 2021 参考答案口径判 ×：仅 new Thread() 创建的是处于新建\n   状态的线程对象，尚未启动成为正在运行的执行线索；且更严格地说，线程\n   是进程中的一条动态执行路径，对象只是其在 Java 中的句柄封装。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 不宜强判。线程对象与执行活动的术语混用，见高风险问题 8。",
    "stem": "8. 在 Java 中，线程是线程类的对象；反过来，用线程类创建的对象就是线程。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×",
    "dispute": "文件答案为 ×。复核：× 不宜强判。线程对象与执行活动的术语混用，见高风险问题 8。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-7-9",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "9",
    "kind": "判断题",
    "question": "9. Java 中任何类都是 Object 的子类。",
    "answer": "",
    "sourceAnswer": "√",
    "explanation": "√（2021 原答案）\n   解析： 除 Object 类本身外，Java 中所有其他类都直接或间接继承自\n       Object 类（课程考试常规表述判 √）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 按课堂口径；严格字面为 ×。Object 自身反例见高风险问题 7。",
    "stem": "9. Java 中任何类都是 Object 的子类。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√",
    "dispute": "文件答案为 √。复核：√ 按课堂口径；严格字面为 ×。Object 自身反例见高风险问题 7。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-7-10",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "10",
    "kind": "判断题",
    "question": "10. Java 程序需要编译后才能运行，优化的编译器能使 Java 程序具有和 C 语言一\n  样的运行效率。",
    "answer": "",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： Java 编译生成的是字节码而非直接的本地机器码，运行依赖 JVM\n     解释/JIT 及垃圾回收等机制，在教材口径下不能说具有和 C 语言完全一样\n   的底层运行效率。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 不宜强判。运行效率取决于实现和工作负载；见高风险问题 8。",
    "stem": "10. Java 程序需要编译后才能运行，优化的编译器能使 Java 程序具有和 C 语言一\n  样的运行效率。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×",
    "dispute": "文件答案为 ×。复核：× 不宜强判。运行效率取决于实现和工作负载；见高风险问题 8。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-7-11",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "11",
    "kind": "判断题",
    "question": "11. 包移入语句使用的关键字是 package 。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 包移入（导入）语句使用的是 import 关键字；package 用于包声\n\n   明。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。import 是导入，package 是包声明。",
    "stem": "11. 包移入语句使用的关键字是 package 。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-7-12",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "12",
    "kind": "判断题",
    "question": "12. 和接口类似，抽象类中所有方法都是抽象方法。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 抽象类可以包含具体实现的非抽象方法。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。抽象类可以有具体方法；Java 21 接口方法也不全是 abstract。",
    "stem": "12. 和接口类似，抽象类中所有方法都是抽象方法。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-7-13",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "13",
    "kind": "判断题",
    "question": "13. Java 程序中，包声明语句必须是第一条语句。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 如果源文件中包含 package 语句，它必须位于所有 import 和类\n   型声明之前，即第一条非注释语句。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判。若存在包声明，它先于 import 和类型声明；源文件也可以没有显式包声明，空行、注释及包注解不能机械理解成普通语句。",
    "stem": "13. Java 程序中，包声明语句必须是第一条语句。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-7-14",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "14",
    "kind": "判断题",
    "question": "14. 实例变量（非静态域）没有缺省值，使用前必须明确赋值。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 实例变量在对象创建时会自动赋予对应类型的默认值（数值为\n       0 / 0.0 ，boolean 为 false ，char 为 '\\u0000' ，引用为 null ）；没\n   有默认值的是局部变量。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。实例字段有默认值；blank final 还受确定赋值规则约束。",
    "stem": "14. 实例变量（非静态域）没有缺省值，使用前必须明确赋值。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-7-15",
    "source": "历年题库 2.7 2021     年试卷（15 题）",
    "number": "15",
    "kind": "判断题",
    "question": "15. 如果子类实例变量隐藏了父类的实例变量，则子类对象中不存在被隐藏的实例\n  变量。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 父类中被隐藏的实例变量依然存在于子类对象的内存中，只是被子\n   类同名变量遮蔽了，仍可通过 super.变量名 或父类引用访问。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。隐藏不删除父类字段；super 访问需在允许的实例上下文中。",
    "stem": "15. 如果子类实例变量隐藏了父类的实例变量，则子类对象中不存在被隐藏的实例\n  变量。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2021-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-8-1",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "1",
    "kind": "判断题",
    "question": "1. 字符串对象的长度是可以变化的。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n   解析： String 是不可变对象（immutable），一旦创建其内容和长度都不\n   能改变（可变字符串应使用 StringBuilder 或 StringBuffer ）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 意图可判。若“字符串对象”特指 String，其长度不可变；StringBuilder 是不同的可变字符序列类型。",
    "stem": "1. 字符串对象的长度是可以变化的。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-8-2",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "2",
    "kind": "判断题",
    "question": "2. 可以使用 length 属性获得字符串的长度。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 数组使用 length 属性（域），而 String 必须调用 length() 方\n   法获取长度。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。String 使用 length() 方法，数组使用 length 字段。",
    "stem": "2. 可以使用 length 属性获得字符串的长度。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-8-3",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "3",
    "kind": "判断题",
    "question": "3. Java 的源代码中定义几个类，编译结果就生成几个以 .class 后缀的字节码。",
    "answer": "",
    "sourceAnswer": "√",
    "explanation": "√（常规口径；严格意义若含接口/匿名内部类则不止，原卷按 √ 理\n   解）\n\n   解析： 每个类（含成员内部类、局部类、匿名类）在编译后都会各自对应\n   生成一个 .class 字节码文件；若仅考虑普通类，定义几个类就生成几个\n       .class 文件。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 仅限简化口径。接口、匿名类及编译器生成的其他类文件可使“几个类恰好几个 class 文件”不成立；题目若按所有源代码情形严格判断应为 ×。",
    "stem": "3. Java 的源代码中定义几个类，编译结果就生成几个以 .class 后缀的字节码。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√",
    "dispute": "文件答案为 √。复核：√ 仅限简化口径。接口、匿名类及编译器生成的其他类文件可使“几个类恰好几个 class 文件”不成立；题目若按所有源代码情形严格判断应为 ×。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-8-4",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "4",
    "kind": "判断题",
    "question": "4. Java 语言的标识符是区分大小写的。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n   解析： Java 严格区分大小写，例如 count 与 Count 是两个不同的标识\n   符。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。Java 标识符区分大小写。",
    "stem": "4. Java 语言的标识符是区分大小写的。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-8-5",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "5",
    "kind": "判断题",
    "question": "5. 即使方法没有返回值，在方法体中也可以使用 return 。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 返回类型为 void 的方法可以使用不带返回值的 return; 语句提\n   前结束方法执行。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。void 方法中可使用 `return;`。",
    "stem": "5. 即使方法没有返回值，在方法体中也可以使用 return 。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-8-6",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "6",
    "kind": "判断题",
    "question": "6. 抽象的方法可以用 final 修饰。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： abstract 要求子类必须重写，final 禁止子类重写，二者不能同\n   时修饰同一个方法。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。同一方法不能同时 abstract 和 final。",
    "stem": "6. 抽象的方法可以用 final 修饰。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-8-7",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "7",
    "kind": "判断题",
    "question": "7. 私有的方法用不用 final 修饰，效果一样。",
    "answer": "",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： private 方法对子类不可见，天然无法被子类重写，因此在继承语\n   义上与 private final 效果相同（隐含 final 特性）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 不宜按‘所有效果相同’强判。应限定重写语义，见高风险问题 9。",
    "stem": "7. 私有的方法用不用 final 修饰，效果一样。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√",
    "dispute": "文件答案为 √。复核：√ 不宜按‘所有效果相同’强判。应限定重写语义，见高风险问题 9。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-8-8",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "8",
    "kind": "判断题",
    "question": "8. 已知接口 I 为：public interface I { public void eat(); } ，则右边的\n  代码能通过编译：public abstract class T implements I { void\n    toEat() { this.eat(); } }",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： T 是抽象类，实现接口 I 时不必给出 eat() 的实现，且 T 继承\n   了接口的抽象方法 eat() ，因此在 toEat() 中调用 this.eat() 完全合\n   法，可以通过编译。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。抽象实现类可暂不实现 eat，实例方法里可调用其抽象方法。",
    "stem": "8. 已知接口 I 为：public interface I { public void eat(); } ，则右边的\n  代码能通过编译：public abstract class T implements I { void\n    toEat() { this.eat(); } }",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-8-9",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "9",
    "kind": "判断题",
    "question": "9. 每个类只允许有一个私有的构造器。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 构造器可以重载，一个类可以有任意多个参数列表不同的 private\n   构造器。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。private 构造器可以重载。",
    "stem": "9. 每个类只允许有一个私有的构造器。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-8-10",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "10",
    "kind": "判断题",
    "question": "10. catch 后面一对小括号中的变量一定是 Throwable 类的实例。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n   解析： Java 规定只有 Throwable 及其子类的类型才能被 throw 抛出和\n   被 catch 捕获，因此 catch 参数必然是 Throwable 类型的实例。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 意图可判。catch 参数的类型属于 Throwable 类型层次，接收到的是抛出的非 null 可抛对象；变量不是对象本身。",
    "stem": "10. catch 后面一对小括号中的变量一定是 Throwable 类的实例。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-8-11",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "11",
    "kind": "判断题",
    "question": "11. Java switch 语句中，default 必须放在所有 case 的最后。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： default 分支可以放在 switch 语句块中的任意位置（开头、中间\n   或末尾），只是习惯上放在最后；若不在最后且没有 break ，匹配后会继续\n   穿透执行后续分支。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。default 不要求必须最后；传统 switch 要考虑穿透。",
    "stem": "11. Java switch 语句中，default 必须放在所有 case 的最后。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "exam-2-8-12",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "12",
    "kind": "判断题",
    "question": "12. 对于某个类中访问控制是 public 的成员，其他任何类都可以访问。",
    "answer": "",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 成员的可访问性受限于其所属类的可访问性。如果该类本身是默认\n   （包级别）访问权限（非 public ），则其他包中的类无法访问该类，也就\n   无法直接访问其 public 成员。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用，须修正原举例。见高风险问题 10。",
    "stem": "12. 对于某个类中访问控制是 public 的成员，其他任何类都可以访问。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×",
    "dispute": "文件答案为 ×。复核：× 可沿用，须修正原举例。见高风险问题 10。 详细理由见逐题讲义。"
  },
  {
    "id": "exam-2-8-13",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "13",
    "kind": "判断题",
    "question": "13. 一个数组一旦被创建，其元素一定会被初始化。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√\n\n   解析： 无论数组是成员变量还是局部变量，只要通过 new 创建数组对象，\n   其所有元素都会被自动初始化为对应类型的默认值（如 0 、false 、\n       null ）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用。数组元素在创建时初始化；显式初始化器可覆盖默认值。",
    "stem": "13. 一个数组一旦被创建，其元素一定会被初始化。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-8-14",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "14",
    "kind": "判断题",
    "question": "14. 子类的方法中可以用 super 关键字调用从父类继承的静态方法。",
    "answer": "√",
    "sourceAnswer": "√",
    "explanation": "√（在子类实例方法中合法，静态方法中不可用）\n   解析： 根据 JLS §15.12.1，在子类的非静态（实例）方法中，super.静态\n     方法名() 语法完全合法，能够通过编译并调用父类的静态方法（尽管规范\n   不推荐这样写；需注意在子类的 static 方法中不能使用 super ）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "√ 可沿用，限子类实例方法和可访问的父类静态方法。`super.method()` 可调用继承的静态方法，静态上下文不能直接使用 super。",
    "stem": "14. 子类的方法中可以用 super 关键字调用从父类继承的静态方法。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：√"
  },
  {
    "id": "exam-2-8-15",
    "source": "历年题库 2.8 2022   11  A    年 月 卷（15 题）",
    "number": "15",
    "kind": "判断题",
    "question": "15. 不使用强制转换，表达式的类型不可能是 short 。",
    "answer": "×",
    "sourceAnswer": "×",
    "explanation": "×\n\n   解析： 单独的 short 类型变量（如 short s = 1; 中的表达式 s ）、\n       short 数组元素 arr[0] 或返回 short 的方法调用，其表达式类型本身\n   就是 short ，无需强制转换。容易混淆的是二元算术运算（如 s1 + s2 ）\n   才会自动提升为 int 。\n\n             38三、编程题（共 题）\n\n 说明：以下按年份整理历年期末试卷全部编程与 UML 设计题（25 题），并补充课\n 程课件第 3–9 章课后编程作业（13 题）。每题均给出解题思路与易错点解析以及\n 规范可运行的参考代码（同一题若含多个类，按单文件非 public 辅助类 + 一个\n  public 主类的形式给出，可直接编译运行；不同题目间若有同名类如 Test 、\n  I 、Number ，练习时请分目录保存）。",
    "origin": "原资料参考答案，除标注外尚未逐题独立复核",
    "audit": "× 可沿用。short 变量、数组元素或 short 返回方法调用都可形成 short 类型表达式。",
    "stem": "15. 不使用强制转换，表达式的类型不可能是 short 。",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/exam-judgment.html#y2022-q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "文件给出的参考答案：×"
  },
  {
    "id": "work-choice-1",
    "source": "综合作业",
    "number": "1",
    "kind": "选择题",
    "question": "1. Java 能够做到“一次编译，到处运行”，其关键在于（ ）。\n\n   A. Java 源代码被直接编译成各个平台的机器码\n\n   B. JRE 中内置了所有操作系统的本地库，程序运行时自动选择\n\n   C. Java 源代码被编译成与平台无关的字节码，由各平台上的 JVM 负责执行\n\n   D. Java 程序只能运行在 Windows 平台上，因此不存在跨平台问题",
    "answer": "C",
    "explanation": "## 1. 跨平台：C\n\n先区分源程序、字节码和机器码：`Hello.java → javac → Hello.class → JVM → 当前平台执行`。C 正确：同一份符合目标 JVM 版本要求的字节码可交给不同平台各自的 JVM 执行。A 把一次编译的产物误认为针对各平台的机器码；B 把跨平台归结为 JRE 内置所有系统库，忽略 JVM 本身是按平台实现的；D 错在 Java 并非只能在 Windows 运行。注意 Java 代码若调用特定操作系统的本地库、依赖路径格式等，实际应用仍可能有平台限制。",
    "origin": "本次整理：逐选项解析",
    "stem": "1. Java 能够做到“一次编译，到处运行”，其关键在于（ ）。",
    "options": [
      {
        "value": "A",
        "text": "Java 源代码被直接编译成各个平台的机器码"
      },
      {
        "value": "B",
        "text": "JRE 中内置了所有操作系统的本地库，程序运行时自动选择"
      },
      {
        "value": "C",
        "text": "Java 源代码被编译成与平台无关的字节码，由各平台上的 JVM 负责执行"
      },
      {
        "value": "D",
        "text": "Java 程序只能运行在 Windows 平台上，因此不存在跨平台问题"
      }
    ],
    "reference": "资料/work-choice.html#q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：C；原作业未附答案。"
  },
  {
    "id": "work-choice-2",
    "source": "综合作业",
    "number": "2",
    "kind": "选择题",
    "question": "2. 源文件 Tool.java 以包声明 package cn.edu.njust.lab; 开头。按照包名与目录结构的对应关系，编\n\n译后的 Tool.class 应位于（ ）。\n\n   A. cn.edu.njust.lab/Tool.class（一个名字带点的目录）\n\n   B. 与源文件同一目录，与包名无关\n\n   C. lab/Tool.class\n\n   D. cn/edu/njust/lab/Tool.class",
    "answer": "D",
    "explanation": "## 2. 包和目录：D（按题目约定）\n\n包名中的点对应目录层级：`cn/edu/njust/lab/Tool.class`，D 符合常规类路径结构。A 把整个包名当作一个带点的目录；C 少了前两级；B 忽略包结构。深一层：`javac` 没有 `-d` 时，生成文件也可能放在源文件所在目录；题目问的是按包名组织、便于类加载的目录约定，不应理解成编译器在所有命令下都自动生成该目录。",
    "origin": "本次整理：逐选项解析",
    "stem": "2. 源文件 Tool.java 以包声明 package cn.edu.njust.lab; 开头。按照包名与目录结构的对应关系，编\n\n译后的 Tool.class 应位于（ ）。",
    "options": [
      {
        "value": "A",
        "text": "cn.edu.njust.lab/Tool.class（一个名字带点的目录）"
      },
      {
        "value": "B",
        "text": "与源文件同一目录，与包名无关"
      },
      {
        "value": "C",
        "text": "lab/Tool.class"
      },
      {
        "value": "D",
        "text": "cn/edu/njust/lab/Tool.class"
      }
    ],
    "reference": "资料/work-choice.html#q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：D；原作业未附答案。"
  },
  {
    "id": "work-choice-3",
    "source": "综合作业",
    "number": "3",
    "kind": "选择题",
    "question": "3. 下列标识符中，合法的是（ ）。\n\n   A. $total_count        B. my-score            C. 2ndPlace            D. static",
    "answer": "A",
    "explanation": "## 3. 标识符：A\n\n`$total_count` 由允许的 `$`、字母和下划线组成；`my-score` 的 `-` 是减号；`2ndPlace` 不能以数字开头；`static` 是关键字。合法不等于推荐：实际代码通常用驼峰命名，少用 `$` 开头。",
    "origin": "本次整理：逐选项解析",
    "stem": "3. 下列标识符中，合法的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "$total_count"
      },
      {
        "value": "B",
        "text": "my-score"
      },
      {
        "value": "C",
        "text": "2ndPlace"
      },
      {
        "value": "D",
        "text": "static"
      }
    ],
    "reference": "资料/work-choice.html#q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：A；原作业未附答案。"
  },
  {
    "id": "work-choice-4",
    "source": "综合作业",
    "number": "4",
    "kind": "选择题",
    "question": "4. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            int a = 17, b = 5;\n            System.out.println(a / b + a % b * 0.5);\n        }\n    }\n\n   A. 4                     B. 4.4                  C. 4.0                  D. 3.9",
    "answer": "C",
    "explanation": "## 4. 整数除法：C\n\n`17 / 5` 的两个操作数都是 `int`，结果为整数 `3`；`17 % 5` 为 `2`；`2 * 0.5` 为 `1.0`；最终 `3 + 1.0` 为 `double` 值 `4.0`。A 的数值相等但输出格式不符；B、D 的运算结果不对。与 `17 / 5.0` 对比：只要除法发生前其中一个操作数是浮点型，结果才是 `3.4`。",
    "origin": "本次整理：逐选项解析",
    "stem": "4. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            int a = 17, b = 5;\n            System.out.println(a / b + a % b * 0.5);\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "4"
      },
      {
        "value": "B",
        "text": "4.4"
      },
      {
        "value": "C",
        "text": "4.0"
      },
      {
        "value": "D",
        "text": "3.9"
      }
    ],
    "reference": "资料/work-choice.html#q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：C；原作业未附答案。"
  },
  {
    "id": "work-choice-5",
    "source": "综合作业",
    "number": "5",
    "kind": "选择题",
    "question": "5. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            int x = 3, y = 3;\n            boolean r1 = (x > 5) && (++x > 0);\n            boolean r2 = (y > 5) & (++y > 0);\n            System.out.println(x + \" \" + y + \" \" + r1 + \" \" + r2);\n        }\n    }\n\n   A. 3 3 false false                                 B. 4 4 true false\n\n   C. 4 4 false false                                D. 3 4 false false",
    "answer": "D",
    "explanation": "## 5. 短路与非短路：D\n\n`x > 5` 为假，`&&` 不再求右边，因此 `x` 保持 3；`y > 5` 也是假，但布尔运算符 `&` 仍计算右边，`++y` 使 `y` 变为 4。两次结果都为 false，所以是 `3 4 false false`。A 漏掉 `&` 的右侧求值；B、C 错误地执行了 `&&` 的右侧，B 的 true 也不对。对比：`||` 左边为真时跳过右边，而布尔 `|` 两边都算。",
    "origin": "本次整理：逐选项解析",
    "stem": "5. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            int x = 3, y = 3;\n            boolean r1 = (x > 5) && (++x > 0);\n            boolean r2 = (y > 5) & (++y > 0);\n            System.out.println(x + \" \" + y + \" \" + r1 + \" \" + r2);\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "3 3 false false"
      },
      {
        "value": "B",
        "text": "4 4 true false"
      },
      {
        "value": "C",
        "text": "4 4 false false"
      },
      {
        "value": "D",
        "text": "3 4 false false"
      }
    ],
    "reference": "资料/work-choice.html#q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：D；原作业未附答案。"
  },
  {
    "id": "work-choice-6",
    "source": "综合作业",
    "number": "6",
    "kind": "选择题",
    "question": "6. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            int i = -16;\n            System.out.println((i >> 2) + \" \" + (i >>> 28));\n        }\n    }\n\n   A. -4 -1                 B. -4 15                C. 4 15                 D. -4 268435455",
    "answer": "B",
    "explanation": "## 6. 有符号和无符号右移：B\n\n`-16 >> 2` 做算术右移，高位补符号位 1，得到 -4；`-16 >>> 28` 逻辑右移，高位补 0，只留下原 32 位补码最高的 4 位 `1111`，即 15。A 把逻辑右移当作符号扩展；C 把算术右移的符号处理错了；D 的 `268435455` 是 `-16 >>> 4` 的结果，而非右移 28 位。`int` 右移位数实际只取低 5 位。",
    "origin": "本次整理：逐选项解析",
    "stem": "6. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            int i = -16;\n            System.out.println((i >> 2) + \" \" + (i >>> 28));\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "-4 -1"
      },
      {
        "value": "B",
        "text": "-4 15"
      },
      {
        "value": "C",
        "text": "4 15"
      },
      {
        "value": "D",
        "text": "-4 268435455"
      }
    ],
    "reference": "资料/work-choice.html#q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：B；原作业未附答案。"
  },
  {
    "id": "work-choice-7",
    "source": "综合作业",
    "number": "7",
    "kind": "选择题",
    "question": "7. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            int[] a = {1, 2, 3};\n            int[] b = a;\n            b[0] = 10;\n            b = new int[]{7, 8};\n            System.out.println(a[0] + \" \" + a.length + \" \" + b.length);\n        }\n    }\n\n   A. 10 3 2                B. 1 3 2                 C. 7 2 2                 D. 10 2 2",
    "answer": "A",
    "explanation": "## 7. 引用与数组：A\n\n开始时 `a`、`b` 指向同一长度为 3 的数组，`b[0]=10` 同时改变 `a` 能看到的那个数组；随后 `b = new int[]{7,8}` 只让 b 改指新数组，不会改变 a。故 `10 3 2`。B 忘记第一次共享修改；C 混淆了重新赋值与修改原数组；D 误以为新数组改变了 a 的长度。数组长度创建后固定。",
    "origin": "本次整理：逐选项解析",
    "stem": "7. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            int[] a = {1, 2, 3};\n            int[] b = a;\n            b[0] = 10;\n            b = new int[]{7, 8};\n            System.out.println(a[0] + \" \" + a.length + \" \" + b.length);\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "10 3 2"
      },
      {
        "value": "B",
        "text": "1 3 2"
      },
      {
        "value": "C",
        "text": "7 2 2"
      },
      {
        "value": "D",
        "text": "10 2 2"
      }
    ],
    "reference": "资料/work-choice.html#q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：A；原作业未附答案。"
  },
  {
    "id": "work-choice-8",
    "source": "综合作业",
    "number": "8",
    "kind": "选择题",
    "question": "8. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            int count = 0;\n            outer:\n            for (int i = 1; i <= 4; i++) {\n                for (int j = 1; j <= 4; j++) {\n                    if (j == i) continue outer;\n                    count++;\n                }\n            }\n            System.out.println(\"count=\" + count);\n        }\n    }\n\n   A. count=16             B. count=10             C. count=12             D. count=6",
    "answer": "D",
    "explanation": "## 8. 带标签的 continue：D\n\n`continue outer` 结束当前外层循环的一次迭代，直接进行外层更新。`i=1,2,3,4` 时，内层在遇到 `j==i` 前分别累加 `0,1,2,3` 次，共 6。A 没有排除跳过的部分；B 的 10、C 的 12 都不是实际累计。与无标签 `continue` 对比：无标签只跳过内层当前一次迭代。",
    "origin": "本次整理：逐选项解析",
    "stem": "8. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            int count = 0;\n            outer:\n            for (int i = 1; i <= 4; i++) {\n                for (int j = 1; j <= 4; j++) {\n                    if (j == i) continue outer;\n                    count++;\n                }\n            }\n            System.out.println(\"count=\" + count);\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "count=16"
      },
      {
        "value": "B",
        "text": "count=10"
      },
      {
        "value": "C",
        "text": "count=12"
      },
      {
        "value": "D",
        "text": "count=6"
      }
    ],
    "reference": "资料/work-choice.html#q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：D；原作业未附答案。"
  },
  {
    "id": "work-choice-9",
    "source": "综合作业",
    "number": "9",
    "kind": "选择题",
    "question": "9. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            int s = 0;\n            for (int k = 1; k <= 3; k++) {\n                switch (k) {\n                    case 1:\n                        s += 1;\n                    case 2:\n                        s += 10;\n                        break;\n                    default:\n                        s += 100;\n                }\n            }\n            System.out.println(s);\n        }\n    }\n\n   A. 111                    B. 21                   C. 121                   D. 1111",
    "answer": "C",
    "explanation": "## 9. switch 穿透：C\n\n`k=1` 从 case 1 进入，先加 1，再因缺少 break 穿透 case 2 加 10，共 11；`k=2` 加 10；`k=3` 走 default 加 100。合计 121。A 漏掉一次 case 2 的 10；B 漏掉 default；D 数值不符。观察 break 的位置，而不是只看 case 标签。",
    "origin": "本次整理：逐选项解析",
    "stem": "9. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            int s = 0;\n            for (int k = 1; k <= 3; k++) {\n                switch (k) {\n                    case 1:\n                        s += 1;\n                    case 2:\n                        s += 10;\n                        break;\n                    default:\n                        s += 100;\n                }\n            }\n            System.out.println(s);\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "111"
      },
      {
        "value": "B",
        "text": "21"
      },
      {
        "value": "C",
        "text": "121"
      },
      {
        "value": "D",
        "text": "1111"
      }
    ],
    "reference": "资料/work-choice.html#q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：C；原作业未附答案。"
  },
  {
    "id": "work-choice-10",
    "source": "综合作业",
    "number": "10",
    "kind": "选择题",
    "question": "10. 执行以下主类 Main，输出结果是（ ）。\n\n    class Ticket {\n        static int sold = 0;\n        int id;\n\n        Ticket() {\n            sold++;\n            id = sold;\n        }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            Ticket t1 = new Ticket();\n            Ticket t2 = new Ticket();\n            t1.sold = 10;\n            Ticket t3 = new Ticket();\n            System.out.println(t1.id + \" \" + t3.id + \" \" + t2.sold);\n        }\n    }\n\n   A. 1 11 11                 B. 1 3 3                 C. 1 3 10                D. 1 11 2",
    "answer": "A",
    "explanation": "## 10. 静态字段共享：A\n\n依次创建后 `t1.id=1`、`t2.id=2`。`t1.sold=10` 改的是 `Ticket` 类共享字段；创建 t3 后 sold 和 t3.id 为 11，因此 `1 11 11`。B 忽略了对共享字段的修改；C 没有正确执行第三次构造；D 把通过 t2 访问的静态字段误当作 t2 独有值。实际代码建议写 `Ticket.sold`，避免误导。",
    "origin": "本次整理：逐选项解析",
    "stem": "10. 执行以下主类 Main，输出结果是（ ）。\n\n    class Ticket {\n        static int sold = 0;\n        int id;\n\n        Ticket() {\n            sold++;\n            id = sold;\n        }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            Ticket t1 = new Ticket();\n            Ticket t2 = new Ticket();\n            t1.sold = 10;\n            Ticket t3 = new Ticket();\n            System.out.println(t1.id + \" \" + t3.id + \" \" + t2.sold);\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "1 11 11"
      },
      {
        "value": "B",
        "text": "1 3 3"
      },
      {
        "value": "C",
        "text": "1 3 10"
      },
      {
        "value": "D",
        "text": "1 11 2"
      }
    ],
    "reference": "资料/work-choice.html#q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：A；原作业未附答案。"
  },
  {
    "id": "work-choice-11",
    "source": "综合作业",
    "number": "11",
    "kind": "选择题",
    "question": "11. 执行以下主类 Main，输出结果是（ ）。\n\n    class Box {\n        int w, h;\n\n        Box() {\n            this(5);\n            System.out.print(\"A\");\n        }\n\n        Box(int side) {\n            this(side, side);\n            System.out.print(\"B\");\n        }\n\n        Box(int w, int h) {\n            this.w = w;\n            this.h = h;\n            System.out.print(\"C\");\n        }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            Box b = new Box();\n            System.out.println(b.w * b.h);\n        }\n    }\n\n   A. ABC25               B. CBA25               C. C25                  D. 编译错误",
    "answer": "B",
    "explanation": "## 11. 构造器链：B\n\n无参构造器调用单参，单参再调用双参；双参先打印 C，返回后打印 B，再返回打印 A；边长为 5，面积输出 25，所以 `CBA25`。A 将进入顺序误当作返回后执行顺序；C 漏掉后续输出；D 不成立：每个 `this(...)` 都在各自构造器第一条语句。可以把它想成压栈、逐层返回。",
    "origin": "本次整理：逐选项解析",
    "stem": "11. 执行以下主类 Main，输出结果是（ ）。\n\n    class Box {\n        int w, h;\n\n        Box() {\n            this(5);\n            System.out.print(\"A\");\n        }\n\n        Box(int side) {\n            this(side, side);\n            System.out.print(\"B\");\n        }\n\n        Box(int w, int h) {\n            this.w = w;\n            this.h = h;\n            System.out.print(\"C\");\n        }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            Box b = new Box();\n            System.out.println(b.w * b.h);\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "ABC25"
      },
      {
        "value": "B",
        "text": "CBA25"
      },
      {
        "value": "C",
        "text": "C25"
      },
      {
        "value": "D",
        "text": "编译错误"
      }
    ],
    "reference": "资料/work-choice.html#q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：B；原作业未附答案。"
  },
  {
    "id": "work-choice-12",
    "source": "综合作业",
    "number": "12",
    "kind": "选择题",
    "question": "12. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        static void change(int x, int[] arr, StringBuilder sb) {\n            x = 100;\n            arr[0] = 100;\n            sb.append(\"!\");\n            sb = new StringBuilder(\"new\");\n        }\n\n        public static void main(String[] args) {\n            int x = 1;\n            int[] arr = {1};\n            StringBuilder sb = new StringBuilder(\"hi\");\n            change(x, arr, sb);\n            System.out.println(x + \" \" + arr[0] + \" \" + sb);\n        }\n    }\n\n   A. 100 100 new          B. 1 100 new            C. 1 1 hi                 D. 1 100 hi!",
    "answer": "D",
    "explanation": "## 12. 参数传递：D\n\nJava 始终按值传参。`x` 的副本被改为 100，不影响外面的 x；数组引用副本仍指向同一数组，`arr[0]` 改成 100；`sb.append` 修改共享对象，随后形参 `sb` 改指新对象不影响外面的引用。结果 `1 100 hi!`。A 错把形参重新赋值传回；B 对 `sb` 犯同样的错误；C 忽略共享对象内部状态的修改。",
    "origin": "本次整理：逐选项解析",
    "stem": "12. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        static void change(int x, int[] arr, StringBuilder sb) {\n            x = 100;\n            arr[0] = 100;\n            sb.append(\"!\");\n            sb = new StringBuilder(\"new\");\n        }\n\n        public static void main(String[] args) {\n            int x = 1;\n            int[] arr = {1};\n            StringBuilder sb = new StringBuilder(\"hi\");\n            change(x, arr, sb);\n            System.out.println(x + \" \" + arr[0] + \" \" + sb);\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "100 100 new"
      },
      {
        "value": "B",
        "text": "1 100 new"
      },
      {
        "value": "C",
        "text": "1 1 hi"
      },
      {
        "value": "D",
        "text": "1 100 hi!"
      }
    ],
    "reference": "资料/work-choice.html#q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：D；原作业未附答案。"
  },
  {
    "id": "work-choice-13",
    "source": "综合作业",
    "number": "13",
    "kind": "选择题",
    "question": "13. 关于下面的代码，说法正确的是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            final int[] arr = {1, 2, 3};\n            final int n = 5;\n            arr[0] = 10;          // 语句 1\n            arr = new int[3];     // 语句 2\n            int m = n + arr[0];   // 语句 3\n        }\n    }\n\n   A. 语句 1 和语句 2 都无法通过编译                 B. 只有语句 1 无法通过编译\n\n   C. 只有语句 2 无法通过编译                      D. 三条语句都能通过编译",
    "answer": "C",
    "explanation": "## 13. final 引用：C\n\n`final int[] arr` 限制的是变量 arr 不能再次指向另一个数组，不是让数组元素不可变。因此语句 1 合法，语句 2 非法；语句 3 本身也合法。A、B 错把 final 引用当成深度不可变；D 漏掉重新赋值错误。整段原程序因为语句 2 不能编译；题目是分别判断哪些语句违规。",
    "origin": "本次整理：逐选项解析",
    "stem": "13. 关于下面的代码，说法正确的是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            final int[] arr = {1, 2, 3};\n            final int n = 5;\n            arr[0] = 10;          // 语句 1\n            arr = new int[3];     // 语句 2\n            int m = n + arr[0];   // 语句 3\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "语句 1 和语句 2 都无法通过编译"
      },
      {
        "value": "B",
        "text": "只有语句 1 无法通过编译"
      },
      {
        "value": "C",
        "text": "只有语句 2 无法通过编译"
      },
      {
        "value": "D",
        "text": "三条语句都能通过编译"
      }
    ],
    "reference": "资料/work-choice.html#q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：C；原作业未附答案。"
  },
  {
    "id": "work-choice-14",
    "source": "综合作业",
    "number": "14",
    "kind": "选择题",
    "question": "14. 类 Account 和 Client 位于不同的包中，Client 不是 Account 的子类。下面四条语句中，能够通过编译\n\n的是（ ）。\n\n    // 文件 bank/Account.java\n    package bank;\n\n    public class Account {\n        private double balance;\n        protected String owner;\n        int level;\n\n        public void show() { }\n    }\n\n    // 文件 app/Client.java\n    package app;\n\n    import bank.Account;\n\n    public class Client {\n        void test() {\n            Account a = new Account();\n            a.balance = 100;   // 语句 1\n            a.owner = \"Tom\";   // 语句 2\n            a.level = 1;       // 语句 3\n            a.show();          // 语句 4\n        }\n    }\n\n   A. 只有语句 4            B. 语句 2 和语句 4       C. 语句 2、3、4         D. 四条语句都可以",
    "answer": "A",
    "explanation": "## 14. 访问权限：A（逐条分析）\n\n非同包、非子类的 Client：不能访问 `private balance`，不能访问 `protected owner`，也不能访问包访问权限的 `level`；`public show()` 可以访问。B、C、D 都包含无权访问的成员。注意原片段同时写入前三条非法访问，因此完整代码实际上不能编译；这里的 A 是把四条语句分别考察的出题意图。跨包子类访问 protected 还有引用类型限制。",
    "origin": "本次整理：逐选项解析",
    "stem": "14. 类 Account 和 Client 位于不同的包中，Client 不是 Account 的子类。下面四条语句中，能够通过编译\n\n的是（ ）。\n\n    // 文件 bank/Account.java\n    package bank;\n\n    public class Account {\n        private double balance;\n        protected String owner;\n        int level;\n\n        public void show() { }\n    }\n\n    // 文件 app/Client.java\n    package app;\n\n    import bank.Account;\n\n    public class Client {\n        void test() {\n            Account a = new Account();\n            a.balance = 100;   // 语句 1\n            a.owner = \"Tom\";   // 语句 2\n            a.level = 1;       // 语句 3\n            a.show();          // 语句 4\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "只有语句 4"
      },
      {
        "value": "B",
        "text": "语句 2 和语句 4"
      },
      {
        "value": "C",
        "text": "语句 2、3、4"
      },
      {
        "value": "D",
        "text": "四条语句都可以"
      }
    ],
    "reference": "资料/work-choice.html#q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：A；原作业未附答案。"
  },
  {
    "id": "work-choice-15",
    "source": "综合作业",
    "number": "15",
    "kind": "选择题",
    "question": "15. 执行以下主类 Main，输出结果是（ ）。\n\n    class Base {\n        static { System.out.print(\"A\"); }\n        { System.out.print(\"B\"); }\n        Base() { System.out.print(\"C\"); }\n    }\n\n    class Sub extends Base {\n        static { System.out.print(\"D\"); }\n        { System.out.print(\"E\"); }\n        Sub() { System.out.print(\"F\"); }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            new Sub();\n            new Sub();\n        }\n    }\n\n   A. DABCEFBCEF        B. ABCDEFABCDEF     C. ADBCEFADBCEF     D. ADBCEFBCEF",
    "answer": "D",
    "explanation": "## 15. 初始化顺序：D\n\n首次使用 Sub 时先初始化父类静态块 A，再初始化子类静态块 D；每次创建对象依次执行父类实例块 B、父类构造器 C、子类实例块 E、子类构造器 F。两次创建得到 `AD` + `BCEF` + `BCEF`。A 把子类静态初始化排到父类前；B、C 把静态初始化错误地重复执行。类初始化针对同一类加载器通常只执行一次。",
    "origin": "本次整理：逐选项解析",
    "stem": "15. 执行以下主类 Main，输出结果是（ ）。\n\n    class Base {\n        static { System.out.print(\"A\"); }\n        { System.out.print(\"B\"); }\n        Base() { System.out.print(\"C\"); }\n    }\n\n    class Sub extends Base {\n        static { System.out.print(\"D\"); }\n        { System.out.print(\"E\"); }\n        Sub() { System.out.print(\"F\"); }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            new Sub();\n            new Sub();\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "DABCEFBCEF"
      },
      {
        "value": "B",
        "text": "ABCDEFABCDEF"
      },
      {
        "value": "C",
        "text": "ADBCEFADBCEF"
      },
      {
        "value": "D",
        "text": "ADBCEFBCEF"
      }
    ],
    "reference": "资料/work-choice.html#q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：D；原作业未附答案。"
  },
  {
    "id": "work-choice-16",
    "source": "综合作业",
    "number": "16",
    "kind": "选择题",
    "question": "16. 执行以下主类 Main，输出结果是（ ）。\n\n    class Father {\n        String name = \"F\";\n        String getName() { return name; }\n        static String kind() { return \"SF\"; }\n    }\n\n    class Son extends Father {\n        String name = \"S\";\n        @Override\n        String getName() { return name; }\n        static String kind() { return \"SS\"; }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            Father f = new Son();\n            System.out.println(f.name + f.getName() + f.kind());\n        }\n    }\n\n   A. SSSS                 B. FSSF                C. FSSS                D. SSSF",
    "answer": "B",
    "explanation": "## 16. 字段、静态方法与实例方法：B\n\n引用声明类型为 Father，实际对象为 Son。字段 `f.name` 按声明类型得到 F；被重写的实例方法 `f.getName()` 动态分派到 Son，得到 S；静态方法 `f.kind()` 按声明类型选择 Father，得到 SF。合并是 `FSSF`。A、C、D 混淆了字段隐藏、静态方法隐藏和实例方法重写。",
    "origin": "本次整理：逐选项解析",
    "stem": "16. 执行以下主类 Main，输出结果是（ ）。\n\n    class Father {\n        String name = \"F\";\n        String getName() { return name; }\n        static String kind() { return \"SF\"; }\n    }\n\n    class Son extends Father {\n        String name = \"S\";\n        @Override\n        String getName() { return name; }\n        static String kind() { return \"SS\"; }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            Father f = new Son();\n            System.out.println(f.name + f.getName() + f.kind());\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "SSSS"
      },
      {
        "value": "B",
        "text": "FSSF"
      },
      {
        "value": "C",
        "text": "FSSS"
      },
      {
        "value": "D",
        "text": "SSSF"
      }
    ],
    "reference": "资料/work-choice.html#q16",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：B；原作业未附答案。"
  },
  {
    "id": "work-choice-17",
    "source": "综合作业",
    "number": "17",
    "kind": "选择题",
    "question": "17. 执行以下主类 Main，输出结果是（ ）。\n\n    class A {\n        A() { show(); }\n        void show() { System.out.print(\"A\"); }\n    }\n\n    class B extends A {\n        int v = 5;\n\n        B() {\n            super();\n            show();\n        }\n\n        @Override\n        void show() { System.out.print(v); }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            new B();\n        }\n    }\n\n   A. A5                    B. 55                   C. 05                   D. AA",
    "answer": "C",
    "explanation": "## 17. 父构造器调用可重写方法：C\n\n父构造器执行时，子对象的 `v` 已有默认值 0，但子类字段初始化 `v=5` 还未执行。动态分派调用 B.show，先打印 0；之后完成子类字段初始化，再调用 show 打印 5。A、D 错把调用视为静态绑定；B 错以为首次调用时 v 已初始化为 5。实际设计中应尽量避免在构造器内调用可重写方法。",
    "origin": "本次整理：逐选项解析",
    "stem": "17. 执行以下主类 Main，输出结果是（ ）。\n\n    class A {\n        A() { show(); }\n        void show() { System.out.print(\"A\"); }\n    }\n\n    class B extends A {\n        int v = 5;\n\n        B() {\n            super();\n            show();\n        }\n\n        @Override\n        void show() { System.out.print(v); }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            new B();\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "A5"
      },
      {
        "value": "B",
        "text": "55"
      },
      {
        "value": "C",
        "text": "05"
      },
      {
        "value": "D",
        "text": "AA"
      }
    ],
    "reference": "资料/work-choice.html#q17",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：C；原作业未附答案。"
  },
  {
    "id": "work-choice-18",
    "source": "综合作业",
    "number": "18",
    "kind": "选择题",
    "question": "18. 执行以下主类 Main，结果是（ ）。\n\n    class Animal { }\n    class Cat extends Animal { }\n    class Dog extends Animal { }\n\n    public class Main {\n        public static void main(String[] args) {\n            Animal a = new Cat();\n            Dog d = (Dog) a;\n            System.out.println(\"done\");\n        }\n    }\n\n   A. 输出 done\n\n   B. 编译错误：Animal 类型不能强制转换为 Dog\n\n   C. 编译通过，转换失败后 d 的值为 null，输出 done\n\n   D. 编译通过，运行时抛出 ClassCastException",
    "answer": "D",
    "explanation": "## 18. 向下转型：D\n\n静态上 Animal 与 Dog 有继承关系，显式转换可以通过编译；运行时 a 指向 Cat，不是 Dog，转换抛出 `ClassCastException`，不会执行输出。A、C 把失败转换当作正常完成；B 忽视允许的向下强制转换。类型检查可以先用 `instanceof`，但并不能改变对象的真实类型。",
    "origin": "本次整理：逐选项解析",
    "stem": "18. 执行以下主类 Main，结果是（ ）。\n\n    class Animal { }\n    class Cat extends Animal { }\n    class Dog extends Animal { }\n\n    public class Main {\n        public static void main(String[] args) {\n            Animal a = new Cat();\n            Dog d = (Dog) a;\n            System.out.println(\"done\");\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "输出 done"
      },
      {
        "value": "B",
        "text": "编译错误：Animal 类型不能强制转换为 Dog"
      },
      {
        "value": "C",
        "text": "编译通过，转换失败后 d 的值为 null，输出 done"
      },
      {
        "value": "D",
        "text": "编译通过，运行时抛出 ClassCastException"
      }
    ],
    "reference": "资料/work-choice.html#q18",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：D；原作业未附答案。"
  },
  {
    "id": "work-choice-19",
    "source": "综合作业",
    "number": "19",
    "kind": "选择题",
    "question": "19. 执行以下主类 Main，输出结果是（ ）。\n\n    interface Swimmer { }\n    class Bird { }\n    class Duck extends Bird implements Swimmer { }\n\n    public class Main {\n        public static void main(String[] args) {\n            Bird b = new Duck();\n            System.out.println((b instanceof Swimmer) + \" \"\n                    + (b instanceof Duck) + \" \"\n                    + (new Bird() instanceof Swimmer));\n        }\n    }\n\n   A. true true false                                 B. false true false\n\n   C. true true true                                 D. 编译错误",
    "answer": "A",
    "explanation": "## 19. instanceof：A\n\n变量 b 实际指向 Duck，Duck 既是 Swimmer 也是 Duck，前两项 true；`new Bird()` 本身未实现 Swimmer，第三项 false。B 只看声明类型，忽略实际对象；C 错认为普通 Bird 对象自动实现接口；D 不对：Bird 不是 final，其子类可能实现 Swimmer，因此这种测试在编译期允许。",
    "origin": "本次整理：逐选项解析",
    "stem": "19. 执行以下主类 Main，输出结果是（ ）。\n\n    interface Swimmer { }\n    class Bird { }\n    class Duck extends Bird implements Swimmer { }\n\n    public class Main {\n        public static void main(String[] args) {\n            Bird b = new Duck();\n            System.out.println((b instanceof Swimmer) + \" \"\n                    + (b instanceof Duck) + \" \"\n                    + (new Bird() instanceof Swimmer));\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "true true false"
      },
      {
        "value": "B",
        "text": "false true false"
      },
      {
        "value": "C",
        "text": "true true true"
      },
      {
        "value": "D",
        "text": "编译错误"
      }
    ],
    "reference": "资料/work-choice.html#q19",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：A；原作业未附答案。"
  },
  {
    "id": "work-choice-20",
    "source": "综合作业",
    "number": "20",
    "kind": "选择题",
    "question": "20. 执行以下主类 Main，输出结果是（ ）。\n\n    class Printer {\n        void print(Object o) { System.out.print(\"PO \"); }\n        void print(String s) { System.out.print(\"PS \"); }\n    }\n\n    class ColorPrinter extends Printer {\n        @Override\n        void print(Object o) { System.out.print(\"CO \"); }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            Printer p = new ColorPrinter();\n            Object o = \"hi\";\n            p.print(o);\n            p.print(\"hi\");\n        }\n    }\n\n   A. PS PS                B. CO CO              C. CO PS               D. PO PS",
    "answer": "C",
    "explanation": "## 20. 先重载、后重写：C\n\n第一句参数变量的声明类型是 Object，编译期选 `print(Object)`，运行时分派到 ColorPrinter，输出 CO；第二句字面量是 String，编译期选更具体的 `print(String)`，子类没有重写它，输出 PS。A、B、D 混淆了编译期重载选择和运行期实例方法分派。运行时不会因为 o 实际装着 String 而重新选择重载。",
    "origin": "本次整理：逐选项解析",
    "stem": "20. 执行以下主类 Main，输出结果是（ ）。\n\n    class Printer {\n        void print(Object o) { System.out.print(\"PO \"); }\n        void print(String s) { System.out.print(\"PS \"); }\n    }\n\n    class ColorPrinter extends Printer {\n        @Override\n        void print(Object o) { System.out.print(\"CO \"); }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            Printer p = new ColorPrinter();\n            Object o = \"hi\";\n            p.print(o);\n            p.print(\"hi\");\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "PS PS"
      },
      {
        "value": "B",
        "text": "CO CO"
      },
      {
        "value": "C",
        "text": "CO PS"
      },
      {
        "value": "D",
        "text": "PO PS"
      }
    ],
    "reference": "资料/work-choice.html#q20",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：C；原作业未附答案。"
  },
  {
    "id": "work-choice-21",
    "source": "综合作业",
    "number": "21",
    "kind": "选择题",
    "question": "21. 已知父类 Parent 的定义如下，在子类 Child 中添加下列哪个方法能通过编译（ ）。\n\n    import java.io.*;\n\n    class Parent {\n        protected Number calc(int x) throws IOException {\n            return x;\n        }\n    }\n\n    class Child extends Parent {\n        // 在此处添加一个方法\n    }\n\n   A. private Number calc(int x) { return x; }\n\n   B. public Integer calc(int x) throws FileNotFoundException { return x; }\n\n   C. protected Number calc(int x) throws Exception { return x; }\n\n   D. protected Object calc(int x) { return x; }",
    "answer": "B",
    "explanation": "## 21. 重写约束：B\n\nB 将访问权限 protected 扩大为 public，返回类型 Integer 是 Number 的子类型，受检异常 FileNotFoundException 是 IOException 的子类型。A 将权限收窄；C 扩大了受检异常范围；D 将返回值从 Number 扩大到 Object，不能协变。可用 `@Override` 帮编译器检查。",
    "origin": "本次整理：逐选项解析",
    "stem": "21. 已知父类 Parent 的定义如下，在子类 Child 中添加下列哪个方法能通过编译（ ）。\n\n    import java.io.*;\n\n    class Parent {\n        protected Number calc(int x) throws IOException {\n            return x;\n        }\n    }\n\n    class Child extends Parent {\n        // 在此处添加一个方法\n    }",
    "options": [
      {
        "value": "A",
        "text": "private Number calc(int x) { return x; }"
      },
      {
        "value": "B",
        "text": "public Integer calc(int x) throws FileNotFoundException { return x; }"
      },
      {
        "value": "C",
        "text": "protected Number calc(int x) throws Exception { return x; }"
      },
      {
        "value": "D",
        "text": "protected Object calc(int x) { return x; }"
      }
    ],
    "reference": "资料/work-choice.html#q21",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：B；原作业未附答案。"
  },
  {
    "id": "work-choice-22",
    "source": "综合作业",
    "number": "22",
    "kind": "选择题",
    "question": "22. 下列关于 abstract 与 final 的说法，正确的是（ ）。\n\n   A. 抽象类不能创建对象，所以不能定义构造器\n\n   B. 抽象类中至少要包含一个抽象方法\n\n   C. 抽象方法可以有方法体，只是子类必须重写它\n\n   D. 一个类不能同时被 abstract 和 final 修饰",
    "answer": "D",
    "explanation": "## 22. abstract 与 final：D\n\n抽象类要允许子类补充实现，final 类禁止继承，所以同一类不能同时具有这两个修饰符。A 错：抽象类可以有构造器供子类构造时调用；B 错：抽象类可以没有抽象方法；C 错：抽象方法没有方法体。注意“抽象类不能直接实例化”不等于“不能有构造器”。",
    "origin": "本次整理：逐选项解析",
    "stem": "22. 下列关于 abstract 与 final 的说法，正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "抽象类不能创建对象，所以不能定义构造器"
      },
      {
        "value": "B",
        "text": "抽象类中至少要包含一个抽象方法"
      },
      {
        "value": "C",
        "text": "抽象方法可以有方法体，只是子类必须重写它"
      },
      {
        "value": "D",
        "text": "一个类不能同时被 abstract 和 final 修饰"
      }
    ],
    "reference": "资料/work-choice.html#q22",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：D；原作业未附答案。"
  },
  {
    "id": "work-choice-23",
    "source": "综合作业",
    "number": "23",
    "kind": "选择题",
    "question": "23. 给定以下定义，下列语句中既能通过编译、运行时也不抛出异常的是（ ）。\n\n    interface Chargeable { }\n    class Device { }\n    class Phone extends Device implements Chargeable { }\n    class Lamp extends Device { }\n\n   A. Device d = new Lamp(); Chargeable c = d;\n\n   B. Chargeable c = (Chargeable) new Lamp();\n\n   C. Device d = new Phone(); Chargeable c = (Chargeable) d;\n\n   D. Phone p = (Phone) new Lamp();",
    "answer": "C",
    "explanation": "## 23. 接口与强制转换：C\n\nC 中 d 实际指向 Phone，该对象实现 Chargeable，显式强制转换成功。A 从 Device 到接口不能不经转换直接赋值；B 可以通过编译，但实际 Lamp 未实现接口，运行时抛异常；D 中 Lamp 和 Phone 是互不继承的两个类，编译期就不能进行这种转换。区分“能否编译”和“实际对象是否兼容”。",
    "origin": "本次整理：逐选项解析",
    "stem": "23. 给定以下定义，下列语句中既能通过编译、运行时也不抛出异常的是（ ）。\n\n    interface Chargeable { }\n    class Device { }\n    class Phone extends Device implements Chargeable { }\n    class Lamp extends Device { }",
    "options": [
      {
        "value": "A",
        "text": "Device d = new Lamp(); Chargeable c = d;"
      },
      {
        "value": "B",
        "text": "Chargeable c = (Chargeable) new Lamp();"
      },
      {
        "value": "C",
        "text": "Device d = new Phone(); Chargeable c = (Chargeable) d;"
      },
      {
        "value": "D",
        "text": "Phone p = (Phone) new Lamp();"
      }
    ],
    "reference": "资料/work-choice.html#q23",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：C；原作业未附答案。"
  },
  {
    "id": "work-choice-24",
    "source": "综合作业",
    "number": "24",
    "kind": "选择题",
    "question": "24. 执行以下主类 Main，输出结果是（ ）。\n\n    interface Left {\n        default String hi() { return \"L\"; }\n    }\n\n    interface Right {\n        default String hi() { return \"R\"; }\n    }\n\n    class Both implements Left, Right {\n        @Override\n        public String hi() {\n            return Left.super.hi() + Right.super.hi();\n        }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            System.out.println(new Both().hi());\n        }\n    }\n\n   A. L\n\n   B. LR\n\n   C. R\n\n   D. 编译错误，一个类不能实现两个有同名默认方法的接口",
    "answer": "B",
    "explanation": "## 24. 默认方法冲突：B\n\nBoth 显式重写 hi，并通过 `Left.super.hi()`、`Right.super.hi()` 分别取得 L 和 R，拼接 LR。A、C 都漏掉另一部分；D 错在把“冲突必须解决”理解成“不能实现两个接口”。若省略重写，两个无关接口的同签名默认方法会冲突。",
    "origin": "本次整理：逐选项解析",
    "stem": "24. 执行以下主类 Main，输出结果是（ ）。\n\n    interface Left {\n        default String hi() { return \"L\"; }\n    }\n\n    interface Right {\n        default String hi() { return \"R\"; }\n    }\n\n    class Both implements Left, Right {\n        @Override\n        public String hi() {\n            return Left.super.hi() + Right.super.hi();\n        }\n    }\n\n    public class Main {\n        public static void main(String[] args) {\n            System.out.println(new Both().hi());\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "L"
      },
      {
        "value": "B",
        "text": "LR"
      },
      {
        "value": "C",
        "text": "R"
      },
      {
        "value": "D",
        "text": "编译错误，一个类不能实现两个有同名默认方法的接口"
      }
    ],
    "reference": "资料/work-choice.html#q24",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：B；原作业未附答案。"
  },
  {
    "id": "work-choice-25",
    "source": "综合作业",
    "number": "25",
    "kind": "选择题",
    "question": "25. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        static int f() {\n            int x = 1;\n            try {\n                x = 2;\n                return x;\n            } finally {\n                x = 3;\n                System.out.print(\"F\");\n            }\n        }\n\n        public static void main(String[] args) {\n            System.out.println(f());\n        }\n    }\n\n   A. F3                    B. F2                   C. 2F                   D. 3F",
    "answer": "B",
    "explanation": "## 25. finally 与返回值：B\n\n`return x` 先计算返回值 2 并暂存，然后执行 finally：把局部 x 改成 3 并打印 F；finally 正常结束后返回先前保存的 2，因此输出 `F2`。A 误以为之后修改局部变量会修改暂存的基本类型返回值；C、D 的输出顺序不对。若 finally 自己执行 return，会覆盖原先的返回，这是另一题型，也通常应避免。",
    "origin": "本次整理：逐选项解析",
    "stem": "25. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        static int f() {\n            int x = 1;\n            try {\n                x = 2;\n                return x;\n            } finally {\n                x = 3;\n                System.out.print(\"F\");\n            }\n        }\n\n        public static void main(String[] args) {\n            System.out.println(f());\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "F3"
      },
      {
        "value": "B",
        "text": "F2"
      },
      {
        "value": "C",
        "text": "2F"
      },
      {
        "value": "D",
        "text": "3F"
      }
    ],
    "reference": "资料/work-choice.html#q25",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：B；原作业未附答案。"
  },
  {
    "id": "work-choice-26",
    "source": "综合作业",
    "number": "26",
    "kind": "选择题",
    "question": "26. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            try {\n                System.out.print(\"1\");\n                int[] a = new int[2];\n                a[2] = 5;\n                System.out.print(\"2\");\n            } catch (ArithmeticException e) {\n                System.out.print(\"3\");\n            } catch (RuntimeException e) {\n                System.out.print(\"4\");\n            } finally {\n                System.out.print(\"5\");\n            }\n            System.out.print(\"6\");\n        }\n    }\n\n   A. 1356                  B. 12456               C. 1456                 D. 145",
    "answer": "C",
    "explanation": "## 26. 异常匹配和 finally：C\n\n先打印 1；长度为 2 的数组合法下标只有 0、1，访问 a[2] 抛 `ArrayIndexOutOfBoundsException`。它不是 ArithmeticException，但属于 RuntimeException，因此打印 4；finally 打印 5，异常已捕获，继续打印 6。结果 1456。A 误匹配异常类型；B 在抛异常后仍执行了 2；D 漏掉 catch 完成后的 6。",
    "origin": "本次整理：逐选项解析",
    "stem": "26. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            try {\n                System.out.print(\"1\");\n                int[] a = new int[2];\n                a[2] = 5;\n                System.out.print(\"2\");\n            } catch (ArithmeticException e) {\n                System.out.print(\"3\");\n            } catch (RuntimeException e) {\n                System.out.print(\"4\");\n            } finally {\n                System.out.print(\"5\");\n            }\n            System.out.print(\"6\");\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "1356"
      },
      {
        "value": "B",
        "text": "12456"
      },
      {
        "value": "C",
        "text": "1456"
      },
      {
        "value": "D",
        "text": "145"
      }
    ],
    "reference": "资料/work-choice.html#q26",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：C；原作业未附答案。"
  },
  {
    "id": "work-choice-27",
    "source": "综合作业",
    "number": "27",
    "kind": "选择题",
    "question": "27. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            String a = \"Java\";\n            String b = \"Ja\" + \"va\";\n            String c = \"Ja\";\n            String d = c + \"va\";\n            System.out.println((a == b) + \" \" + (a == d) + \" \" + (a == d.intern()));\n        }\n    }\n\n   A. true false true                                 B. true true true\n\n   C. false false true                               D. true false false",
    "answer": "A",
    "explanation": "## 27. 字符串常量池：A\n\n`\"Ja\" + \"va\"` 是编译期常量表达式，与 `\"Java\"` 使用同一驻留字符串，所以 a==b 为 true；c 不是 final 常量变量，`c + \"va\"` 在运行期形成新字符串，a==d 为 false；`d.intern()` 返回相应驻留字符串，a 与其引用相同。B 忽略运行期拼接；C 错误处理常量折叠；D 对 intern 的结果判断错误。比较内容优先用 `equals`。",
    "origin": "本次整理：逐选项解析",
    "stem": "27. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            String a = \"Java\";\n            String b = \"Ja\" + \"va\";\n            String c = \"Ja\";\n            String d = c + \"va\";\n            System.out.println((a == b) + \" \" + (a == d) + \" \" + (a == d.intern()));\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "true false true"
      },
      {
        "value": "B",
        "text": "true true true"
      },
      {
        "value": "C",
        "text": "false false true"
      },
      {
        "value": "D",
        "text": "true false false"
      }
    ],
    "reference": "资料/work-choice.html#q27",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：A；原作业未附答案。"
  },
  {
    "id": "work-choice-28",
    "source": "综合作业",
    "number": "28",
    "kind": "选择题",
    "question": "28. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            String s = \"abc\";\n            s.toUpperCase();\n            s.concat(\"d\");\n            StringBuilder sb = new StringBuilder(\"abc\");\n            sb.append(\"d\").reverse();\n            System.out.println(s + \" \" + sb);\n        }\n    }\n\n   A. ABCD dcba           B. ABCd dcba           C. abc abcd             D. abc dcba",
    "answer": "D",
    "explanation": "## 28. 不可变 String 和可变 StringBuilder：D\n\n`s.toUpperCase()` 和 `s.concat(\"d\")` 返回新字符串，结果未赋回，因此 s 仍为 abc；builder 的 append 和 reverse 原地修改同一个对象，结果 dcba。A、B 把 String 当成可变对象；C 漏掉 reverse。需要改变变量所引用的字符串时写 `s = s.toUpperCase()`。",
    "origin": "本次整理：逐选项解析",
    "stem": "28. 执行以下主类 Main，输出结果是（ ）。\n\n    public class Main {\n        public static void main(String[] args) {\n            String s = \"abc\";\n            s.toUpperCase();\n            s.concat(\"d\");\n            StringBuilder sb = new StringBuilder(\"abc\");\n            sb.append(\"d\").reverse();\n            System.out.println(s + \" \" + sb);\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "ABCD dcba"
      },
      {
        "value": "B",
        "text": "ABCd dcba"
      },
      {
        "value": "C",
        "text": "abc abcd"
      },
      {
        "value": "D",
        "text": "abc dcba"
      }
    ],
    "reference": "资料/work-choice.html#q28",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：D；原作业未附答案。"
  },
  {
    "id": "work-choice-29",
    "source": "综合作业",
    "number": "29",
    "kind": "选择题",
    "question": "29. 执行以下主类 Main，输出结果是（ ）。\n\n    class Worker extends Thread {\n        @Override\n        public void run() {\n            System.out.print(Thread.currentThread().getName() + \" \");\n        }\n    }\n\n    public class Main {\n        public static void main(String[] args) throws InterruptedException {\n            Worker w = new Worker();\n            w.setName(\"worker\");\n            w.run();\n            w.start();\n            w.join();\n        }\n    }\n\n   A. worker worker        B. main worker          C. main main            D. worker main",
    "answer": "B",
    "explanation": "## 29. run、start 与 join：B\n\n直接调用 `w.run()` 是普通方法调用，仍在 main 线程中，输出 main；`w.start()` 才启动 worker 线程执行 run，输出 worker；join 等待 worker 结束。A 以为直接调用也切换线程；C 以为 start 仍在 main 中执行；D 把两次顺序或线程搞反。join 在第二次输出之后等待，因此这里顺序确定。",
    "origin": "本次整理：逐选项解析",
    "stem": "29. 执行以下主类 Main，输出结果是（ ）。\n\n    class Worker extends Thread {\n        @Override\n        public void run() {\n            System.out.print(Thread.currentThread().getName() + \" \");\n        }\n    }\n\n    public class Main {\n        public static void main(String[] args) throws InterruptedException {\n            Worker w = new Worker();\n            w.setName(\"worker\");\n            w.run();\n            w.start();\n            w.join();\n        }\n    }",
    "options": [
      {
        "value": "A",
        "text": "worker worker"
      },
      {
        "value": "B",
        "text": "main worker"
      },
      {
        "value": "C",
        "text": "main main"
      },
      {
        "value": "D",
        "text": "worker main"
      }
    ],
    "reference": "资料/work-choice.html#q29",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：B；原作业未附答案。"
  },
  {
    "id": "work-choice-30",
    "source": "综合作业",
    "number": "30",
    "kind": "选择题",
    "question": "30. 关于 synchronized 与线程间通信，下列说法正确的是（ ）。\n\n   A. 一个线程正在执行某对象的 synchronized 实例方法时，其他线程不能同时执行该对象的另一个\n\n   synchronized 实例方法\n\n   B. notify() 执行后，被唤醒的线程立即获得对象锁并继续运行\n\n   C. wait() 可以在程序的任何位置调用，不需要先获得对象锁\n\n   D. synchronized 修饰静态方法时，锁住的是当前对象 this",
    "answer": "",
    "explanation": "## 30. 同步与等待：A\n\n同一个对象的 synchronized 实例方法使用该对象的同一把监视器锁，**一个线程持有锁期间**，其他线程不能进入同一对象需要这把锁的 synchronized 实例方法，这是 A 的通常出题意图。但 A 如果严格理解为“只要方法尚未返回就始终不能进入”，就不严谨：方法执行期间调用该对象的 wait() 会暂时释放监视器，其他线程可以进入。因此这里不将 A 当成无条件正确的唯一结论。B 错：notify 只是使等待线程有机会重新竞争锁，不会立即把锁交给它；C 错：调用 wait 必须持有该对象监视器；D 错：静态 synchronized 方法使用类对应的 Class 对象的锁。不同实例的实例锁通常不同。",
    "origin": "本次整理：逐选项解析；第 30 题有表述歧义",
    "stem": "30. 关于 synchronized 与线程间通信，下列说法正确的是（ ）。",
    "options": [
      {
        "value": "A",
        "text": "一个线程正在执行某对象的 synchronized 实例方法时，其他线程不能同时执行该对象的另一个\n\n   synchronized 实例方法"
      },
      {
        "value": "B",
        "text": "notify() 执行后，被唤醒的线程立即获得对象锁并继续运行"
      },
      {
        "value": "C",
        "text": "wait() 可以在程序的任何位置调用，不需要先获得对象锁"
      },
      {
        "value": "D",
        "text": "synchronized 修饰静态方法时，锁住的是当前对象 this"
      }
    ],
    "reference": "资料/work-choice.html#q30",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：A（课堂意图，严格表述有争议）；原作业未附答案。",
    "dispute": "原作业没有提供答案。A 是通常的课堂意图，但线程在 synchronized 方法中调用同一对象的 wait() 会暂时释放锁，因此按字面说方法执行期间其他线程始终不能进入并不严谨；故不自动判分。"
  },
  {
    "id": "work-judge-1",
    "source": "综合作业",
    "number": "1",
    "kind": "判断题",
    "question": "1. Java 中 boolean 类型可以与 int 类型相互转换，例如可以用 0 表示 false。（　　）",
    "answer": "×",
    "explanation": "1. **×**。`boolean` 与数值类型之间没有 Java 内置的直接数值转换。C/C++ 常用 0 表示假，Java 的条件表达式必须是 boolean，例如 `n != 0`。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "1. Java 中 boolean 类型可以与 int 类型相互转换，例如可以用 0 表示 false。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-2",
    "source": "综合作业",
    "number": "2",
    "kind": "判断题",
    "question": "2. 源文件 Shapes.java 中只定义了 public class Circle { } 和 class Square { } 两个类，这个源\n\n文件能够通过编译。（　　）",
    "answer": "×",
    "explanation": "2. **×**。公开顶层类 Circle 通常要求源文件名为 `Circle.java`；原题为 `Shapes.java`，按普通文件系统编译会因不匹配而报错。非 public 的 Square 不要求单独同名文件。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "2. 源文件 Shapes.java 中只定义了 public class Circle { } 和 class Square { } 两个类，这个源\n\n文件能够通过编译。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-3",
    "source": "综合作业",
    "number": "3",
    "kind": "判断题",
    "question": "3. 在 x86 架构的 Windows 电脑上用 javac 编译得到的 Hello.class 中保存的是 x86 机器码，因此不能拿到\n\nARM 架构的 Mac 上运行。（　　）",
    "answer": "×",
    "explanation": "3. **×**。`javac` 生成的是 JVM 字节码，并非 x86 本地机器码；目标平台需要有兼容版本的 JVM，应用中的平台相关依赖也须兼容。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "3. 在 x86 架构的 Windows 电脑上用 javac 编译得到的 Hello.class 中保存的是 x86 机器码，因此不能拿到\n\nARM 架构的 Mac 上运行。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-4",
    "source": "综合作业",
    "number": "4",
    "kind": "判断题",
    "question": "4. 语句 float f = 2.5; 能够通过编译。（　　）",
    "answer": "×",
    "explanation": "4. **×**。`2.5` 默认是 double，不能直接将一般 double 表达式赋给 float；可写 `2.5f` 或显式强转。整数常量在范围内可缩窄赋值，不代表 double 常量可以同样隐式缩窄。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "4. 语句 float f = 2.5; 能够通过编译。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-5",
    "source": "综合作业",
    "number": "5",
    "kind": "判断题",
    "question": "5. 方法中的局部变量在使用前必须先被赋值；而类的非 final 成员变量即使不显式赋值，也有默认初始值。\n\n（　　）",
    "answer": "√",
    "explanation": "5. **√**。局部变量必须在读取前确定已赋值；类中的非 final 字段有默认值，如 int 为 0、引用为 null。空白 final 字段虽先有默认状态，但还有必须在构造结束前确定赋值等额外规则。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "5. 方法中的局部变量在使用前必须先被赋值；而类的非 final 成员变量即使不显式赋值，也有默认初始值。\n\n（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-6",
    "source": "综合作业",
    "number": "6",
    "kind": "判断题",
    "question": "6. 语句 char c = 'A' + 2; 能够通过编译，执行后 c 的值为 'C'。（　　）",
    "answer": "√",
    "explanation": "6. **√**。`'A'+2` 是值为 67 的 int 编译期常量表达式，值在 char 范围内，因此可以常量缩窄赋值，结果为 C。若使用非 final 的 int 变量参与加法，就不能仅因为运行时值在范围内而直接赋给 char。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "6. 语句 char c = 'A' + 2; 能够通过编译，执行后 c 的值为 'C'。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-7",
    "source": "综合作业",
    "number": "7",
    "kind": "判断题",
    "question": "7. 执行 int[] a = new int[5]; a = new int[10]; 后，原来那个长度为 5 的数组对象被扩展成了长度\n\n10。（　　）",
    "answer": "×",
    "explanation": "7. **×**。原数组长度始终为 5；第二个 `new` 创建新的长度为 10 的数组，变量 a 改为指向它。原数组无其他引用时可能被垃圾回收。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "7. 执行 int[] a = new int[5]; a = new int[10]; 后，原来那个长度为 5 的数组对象被扩展成了长度\n\n10。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-8",
    "source": "综合作业",
    "number": "8",
    "kind": "判断题",
    "question": "8. 表达式 0.1 + 0.2 == 0.3 的值为 true。（　　）",
    "answer": "×",
    "explanation": "8. **×**。这些十进制小数以二进制浮点数近似表示，Java 中该表达式为 false。比较实际测量值时可根据业务选合适的误差容限；金额等十进制精确计算通常考虑 BigDecimal。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "8. 表达式 0.1 + 0.2 == 0.3 的值为 true。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-9",
    "source": "综合作业",
    "number": "9",
    "kind": "判断题",
    "question": "9. switch 语句中，case 后面可以写一个普通的（没有 final 修饰的）局部变量。（　　）",
    "answer": "×",
    "explanation": "9. **×**。传统 switch 的 case 标签需要符合相应规则的常量表达式等，普通局部变量即便当前值不变也不是编译期常量。Java 21 还支持模式匹配 case，但它不是把普通局部变量直接当作常量标签。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "9. switch 语句中，case 后面可以写一个普通的（没有 final 修饰的）局部变量。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-10",
    "source": "综合作业",
    "number": "10",
    "kind": "判断题",
    "question": "10. 类 Point 中只定义了构造器 Point(int x, int y)，那么语句 new Point() 会导致编译错误。\n\n（　　）",
    "answer": "√",
    "explanation": "10. **√**。一旦声明了构造器，编译器不再为该类自动补无参默认构造器；因此 `new Point()` 找不到匹配构造器。若自己另外定义了无参构造器，结论不同。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "10. 类 Point 中只定义了构造器 Point(int x, int y)，那么语句 new Point() 会导致编译错误。\n\n（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-11",
    "source": "综合作业",
    "number": "11",
    "kind": "判断题",
    "question": "11. 在构造器中用 this(...) 调用本类的其他构造器时，这条调用必须是构造器中的第一条语句。（　　）",
    "answer": "√",
    "explanation": "11. **√（Java 21）**。显式调用 `this(...)` 必须处于该构造器的第一条语句，且不能与另一个 `super(...)` 同时作为构造器调用。新版本语法可能变化，考试以课程指定版本为准。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "11. 在构造器中用 this(...) 调用本类的其他构造器时，这条调用必须是构造器中的第一条语句。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-12",
    "source": "综合作业",
    "number": "12",
    "kind": "判断题",
    "question": "12. 静态方法中可以直接用 this 访问当前对象的实例变量。（　　）",
    "answer": "×",
    "explanation": "12. **×**。静态方法属于类，没有隐含的当前实例，因此不能直接使用 this；可以接收某个对象引用，再通过该引用访问可访问的实例成员。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "12. 静态方法中可以直接用 this 访问当前对象的实例变量。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-13",
    "source": "综合作业",
    "number": "13",
    "kind": "判断题",
    "question": "13. 类的静态初始化块在每次创建该类的对象时都会执行一次。（　　）",
    "answer": "×",
    "explanation": "13. **×**。静态初始化块属于类初始化的一部分，同一类加载器下通常执行一次，不是每次 new 都执行；实例初始化块才随每次对象创建运行。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "13. 类的静态初始化块在每次创建该类的对象时都会执行一次。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-14",
    "source": "综合作业",
    "number": "14",
    "kind": "判断题",
    "question": "14. 类 A 中有一个没有写访问修饰符的成员变量 x；与 A 位于不同包中的子类 B，可以在自己的方法中直接\n\n访问 x。（　　）",
    "answer": "×",
    "explanation": "14. **×**。无修饰符表示包访问权限，不同包的子类也不能直接访问该成员。protected 与包访问权限不同，但跨包子类访问 protected 也有使用方式限制。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "14. 类 A 中有一个没有写访问修饰符的成员变量 x；与 A 位于不同包中的子类 B，可以在自己的方法中直接\n\n访问 x。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q14",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-15",
    "source": "综合作业",
    "number": "15",
    "kind": "判断题",
    "question": "15. 通过对象 t1 修改了某个静态变量后，再通过同一个类的另一个对象 t2 读取该静态变量，读到的是修改\n\n后的值。（　　）",
    "answer": "√",
    "explanation": "15. **√（通常单线程语境）**。同一个已加载类的静态字段由该类对象共享，t1 和 t2 通过对象名访问的实际是同一字段。并发场景另需考虑同步与可见性；不同类加载器加载的同名类也各有自己的静态字段。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "15. 通过对象 t1 修改了某个静态变量后，再通过同一个类的另一个对象 t2 读取该静态变量，读到的是修改\n\n后的值。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q15",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-16",
    "source": "综合作业",
    "number": "16",
    "kind": "判断题",
    "question": "16. 接口之间可以多重扩展，例如 interface C extends A, B { } 是合法的写法。（　　）",
    "answer": "√",
    "explanation": "16. **√**。接口可 `extends` 多个接口，逗号分隔；类用 `implements` 实现接口。类只能有一个直接父类。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "16. 接口之间可以多重扩展，例如 interface C extends A, B { } 是合法的写法。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q16",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-17",
    "source": "综合作业",
    "number": "17",
    "kind": "判断题",
    "question": "17. 子类重写父类的 public 方法时，可以把它的访问权限改为 protected。（　　）",
    "answer": "×",
    "explanation": "17. **×**。重写不能降低访问权限；父类 public 方法的重写方法也必须是 public，protected 范围更小。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "17. 子类重写父类的 public 方法时，可以把它的访问权限改为 protected。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q17",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-18",
    "source": "综合作业",
    "number": "18",
    "kind": "判断题",
    "question": "18. 子类中定义了与父类 private 方法同名、同参数的方法，这不构成方法重写。（　　）",
    "answer": "√",
    "explanation": "18. **√**。父类 private 方法不被子类继承，子类定义同名同参数方法不是对它的重写。即使名称相同，也不能仅凭名称判定动态分派关系。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "18. 子类中定义了与父类 private 方法同名、同参数的方法，这不构成方法重写。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q18",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-19",
    "source": "综合作业",
    "number": "19",
    "kind": "判断题",
    "question": "19. final 修饰的方法不能被子类重写，final 修饰的类不能被继承。（　　）",
    "answer": "√",
    "explanation": "19. **√**。final 方法不能被重写，final 类不能被继承。final 方法仍可按不同参数列表重载；final 引用的对象内部状态也未必不可变。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "19. final 修饰的方法不能被子类重写，final 修饰的类不能被继承。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q19",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-20",
    "source": "综合作业",
    "number": "20",
    "kind": "判断题",
    "question": "20. 抽象类不能用 new 直接创建对象，因此抽象类中不能定义构造器。（　　）",
    "answer": "×",
    "explanation": "20. **×**。抽象类不能直接用 `new 抽象类()` 创建该类实例，但可以定义构造器，由具体子类构造过程调用。匿名子类实例化是另一种情形。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "20. 抽象类不能用 new 直接创建对象，因此抽象类中不能定义构造器。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q20",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-21",
    "source": "综合作业",
    "number": "21",
    "kind": "判断题",
    "question": "21. 子类构造器中若没有显式调用 super(...) 或 this(...)，编译器会在其第一行自动插入 super()。（　　）",
    "answer": "√",
    "explanation": "21. **√（普通子类构造器、Java 21）**。没有显式 this 或 super 委托时编译器插入无参 `super()`；如果父类没有可访问的无参构造器，编译失败。根类 Object 等不应机械套用这一入门规则。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "21. 子类构造器中若没有显式调用 super(...) 或 this(...)，编译器会在其第一行自动插入 super()。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q21",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-22",
    "source": "综合作业",
    "number": "22",
    "kind": "判断题",
    "question": "22. 同一个类中的 void f(int x) 和 int f(int y) 不能同时存在，因为仅返回类型不同不构成方法重\n\n载。（　　）",
    "answer": "√",
    "explanation": "22. **√**。方法签名不靠返回类型或参数名区分；这两个声明的名称和参数类型相同，不能在同一类同时存在。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "22. 同一个类中的 void f(int x) 和 int f(int y) 不能同时存在，因为仅返回类型不同不构成方法重\n\n载。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q22",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-23",
    "source": "综合作业",
    "number": "23",
    "kind": "判断题",
    "question": "23. 接口中定义的变量默认是 public static final 的，实现类不能修改它的值。（　　）",
    "answer": "√",
    "explanation": "23. **√，需区分引用与对象**。接口字段隐式为 public static final，不能给字段再次赋值；若字段是可变对象的引用，其内部状态仍可能改变。题目中“不能修改它的值”指字段值本身。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "23. 接口中定义的变量默认是 public static final 的，实现类不能修改它的值。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q23",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-24",
    "source": "综合作业",
    "number": "24",
    "kind": "判断题",
    "question": "24. 接口中用 default 修饰的方法带有方法体，非抽象的实现类可以不重写它。（　　）",
    "answer": "√",
    "explanation": "24. **√，在没有其他冲突时**。default 方法有方法体，普通实现类可以继承它；若从多个无关接口继承了冲突的默认方法，必须解决冲突。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "24. 接口中用 default 修饰的方法带有方法体，非抽象的实现类可以不重写它。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q24",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-25",
    "source": "综合作业",
    "number": "25",
    "kind": "判断题",
    "question": "25. NullPointerException 属于受检异常，编译器强制要求程序对它进行捕获或声明。（　　）",
    "answer": "×",
    "explanation": "25. **×**。NullPointerException 是 RuntimeException 的子类，属于非受检异常；不强制捕获或在 throws 中声明，但仍应通过正确的空值处理避免错误。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "25. NullPointerException 属于受检异常，编译器强制要求程序对它进行捕获或声明。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q25",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-26",
    "source": "综合作业",
    "number": "26",
    "kind": "判断题",
    "question": "26. main 方法头声明了 throws Exception 后，在 main 中调用一个声明 throws IOException 的方法\n\n时，可以不写 try-catch。（　　）",
    "answer": "√",
    "explanation": "26. **√**。IOException 是 Exception 的子类，main 声明 `throws Exception` 可将该受检异常继续向调用方传播。声明不会消灭异常，运行时仍可能因未处理异常而终止。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "26. main 方法头声明了 throws Exception 后，在 main 中调用一个声明 throws IOException 的方法\n\n时，可以不写 try-catch。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q26",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-27",
    "source": "综合作业",
    "number": "27",
    "kind": "判断题",
    "question": "27. 多异常捕获 catch (FileNotFoundException | IOException e) 能够通过编译。（　　）",
    "answer": "×",
    "explanation": "27. **×**。多重捕获的备选异常类型不能有子类与父类关系；FileNotFoundException 继承 IOException，捕获 IOException 已覆盖前者。可只捕获 IOException，或分别 catch 且先写子类。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "27. 多异常捕获 catch (FileNotFoundException | IOException e) 能够通过编译。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q27",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-28",
    "source": "综合作业",
    "number": "28",
    "kind": "判断题",
    "question": "28. 父类方法声明 throws FileNotFoundException，子类重写该方法时改为声明 throws IOException，能\n\n够通过编译。（　　）",
    "answer": "×",
    "explanation": "28. **×**。重写方法不能扩大受检异常范围；IOException 比 FileNotFoundException 更宽。可以不声明该异常、声明相同类型或其更窄子类型，也可抛出符合规则的非受检异常。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "28. 父类方法声明 throws FileNotFoundException，子类重写该方法时改为声明 throws IOException，能\n\n够通过编译。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q28",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-judge-29",
    "source": "综合作业",
    "number": "29",
    "kind": "判断题",
    "question": "29. String 对象创建后内容不可改变；执行 s.concat(\"x\") 之后，s 所指向的原对象内容保持不变。（　　）",
    "answer": "√",
    "explanation": "29. **√**。String 不可变，concat 返回结果而不修改原对象；未接收返回值时，s 仍指向原字符串。与会修改自身的 StringBuilder.append 对照。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "29. String 对象创建后内容不可改变；执行 s.concat(\"x\") 之后，s 所指向的原对象内容保持不变。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q29",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：√；原作业未附答案。"
  },
  {
    "id": "work-judge-30",
    "source": "综合作业",
    "number": "30",
    "kind": "判断题",
    "question": "30. 直接调用线程对象的 run() 方法，也会启动一个新的线程来执行 run() 中的代码。（　　）",
    "answer": "×",
    "explanation": "30. **×**。直接调用 run 是当前线程中的普通调用；调用 start 才会启动新线程并由其执行 run。线程结束后不能再次对同一 Thread 对象调用 start。",
    "origin": "本次整理：判断题解析，待进一步复核",
    "stem": "30. 直接调用线程对象的 run() 方法，也会启动一个新的线程来执行 run() 中的代码。（　　）",
    "options": [
      {
        "value": "√",
        "text": "正确"
      },
      {
        "value": "×",
        "text": "错误"
      }
    ],
    "reference": "资料/work-judge.html#q30",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "本次整理的答案：×；原作业未附答案。"
  },
  {
    "id": "work-code-1",
    "source": "综合作业",
    "number": "1",
    "kind": "编程题",
    "question": "1. 图书类的设计（封装、构造器、toString）\n\n设计并实现一个图书类 Book，包含以下私有属性：书名 title（String）、作者 author（String）、 ISBN\n\n编号 isbn（String）、单价 price（double，单位为元）和库存数量 stock（int）。要求：\n\n  1. 只提供一个带参数的构造器，用于初始化全部属性。\n\n 2. 定义方法 boolean sell(int n)：卖出 n 本书。只有当 n > 0 且库存足够时才扣减库存并返回 true，\n\n  否则不改变库存并返回 false。\n\n 3. 定义方法 void discount(double rate)：按折扣率调整单价，例如 rate 为 0.8 表示打八折。 rate\n  必须满足 0 < rate ≤ 1，否则单价保持不变。\n\n 4. 改写 Object 类的 toString() 方法，返回图书的全部信息。\n\n再编写主类 BookTest，在 main 方法中：创建一本图书，书名为“Java 程序设计”，作者为“李明”，ISBN\n\n为“978-7-111-00001-2”， 单价 59.0 元，库存 10 本；先输出它的信息；然后依次卖出 3 本、卖出 20\n\n本，分别输出是否成功； 再打八折，并尝试用 1.5 的折扣率调价；最后输出图书的当前信息。",
    "answer": "",
    "explanation": "## 1. 图书：把不变量放进对象的方法\n\n代码：[BookTest.java](综合作业代码/BookTest.java)。`Book` 保存状态，`BookTest` 负责创建对象并调用方法。五个属性私有；唯一构造器一次初始化完整信息。`sell(n)` 先判断 `n <= 0 || n > stock`：非法时提前返回 false，不做扣减；有效时扣减并返回 true。`discount(rate)` 只在 `0 < rate <= 1` 时修改价格。`toString` 被 println 自动调用。\n\n状态变化：库存 `10 → 7 → 7`；价格 `59.0 → 47.2 → 47.2`。第二次卖书和 1.5 折扣率都不满足条件，不能改变原状态。要注意“八折”表示乘以 0.8，而不是减去 0.8；返回 false 不能漏掉，否则调用方无法区分失败和成功。\n\n本题按题设使用 double；实际财务软件通常采用适当的十进制表示和明确的舍入规则，不能直接依赖 double 显示为精确货币结果。\n\n完整参考代码：\n\n```java\nclass Book {\n    private String title, author, isbn;\n    private double price;\n    private int stock;\n\n    public Book(String title, String author, String isbn, double price, int stock) {\n        this.title = title;\n        this.author = author;\n        this.isbn = isbn;\n        this.price = price;\n        this.stock = stock;\n    }\n\n    public boolean sell(int n) {\n        if (n <= 0 || n > stock) return false;\n        stock -= n;\n        return true;\n    }\n\n    public void discount(double rate) {\n        if (rate > 0 && rate <= 1) price *= rate;\n    }\n\n    @Override public String toString() {\n        return \"书名=\" + title + \", 作者=\" + author + \", ISBN=\" + isbn\n                + \", 单价=\" + price + \", 库存=\" + stock;\n    }\n}\n\npublic class BookTest {\n    public static void main(String[] args) {\n        Book book = new Book(\"Java 程序设计\", \"李明\", \"978-7-111-00001-2\", 59.0, 10);\n        System.out.println(book);\n        System.out.println(\"卖出 3 本：\" + book.sell(3));\n        System.out.println(\"卖出 20 本：\" + book.sell(20));\n        book.discount(0.8);\n        book.discount(1.5);\n        System.out.println(book);\n    }\n}\n\n```\n\n一次实测输出：\n\n```text\n书名=Java 程序设计, 作者=李明, ISBN=978-7-111-00001-2, 单价=59.0, 库存=10\n\n卖出 3 本：true\n\n卖出 20 本：false\n\n书名=Java 程序设计, 作者=李明, ISBN=978-7-111-00001-2, 单价=47.2, 库存=7\n\n\n```",
    "origin": "本次整理：代码已在 Java 21 编译运行",
    "reference": "资料/work-code.html#q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "work-code-2",
    "source": "综合作业",
    "number": "2",
    "kind": "编程题",
    "question": "2. 员工工资系统（继承、抽象类、接口、多态、UML）\n\n某公司有全职员工和兼职员工两类，需要统一生成工资条并统计工资。按以下要求设计并实现程序：\n\n  1. 定义接口 Payable，声明两个方法：double monthlyPay() 返回月工资（元）； String payslip()\n\n  返回一行工资条文字。\n\n 2. 定义抽象类 Employee 实现接口 Payable，包含私有属性工号 id（String）和姓名 name（String），\n  只提供一个带参构造器。Employee 中实现 payslip()，返回“工号 姓名 类别 月工资”， 其中“类别”\n\n  由抽象方法 String category() 给出；monthlyPay() 和 category() 都留给子类实现。\n\n 3. 定义 Employee 的两个子类：\n\n   全职员工 FullTimeEmployee，私有属性基本工资 baseSalary 和绩效奖金 bonus（均为\n      double）， 月工资 = 基本工资 + 绩效奖金，类别为“全职”；\n\n   兼职员工 PartTimeEmployee，私有属性时薪 hourlyRate（double）和本月工时 hours（int），\n   月工资 = 时薪 × 工时，其中超过 80 小时的部分按 1.5 倍时薪计算，类别为“兼职”。\n\n  每个类只提供一个带参构造器，通过 super(...) 初始化父类部分。\n\n 4. 编写主类 PayrollTest，其中定义静态方法 static double total(Payable[] list) 返回数组中\n\n  所有人的工资总额。 在 main 中创建一个 Payable 类型的数组，存放： 全职员工（E01，“王芳”，基\n\n  本工资 8000，奖金 2500）、全职员工（E02，“孙磊”，基本工资 7000，奖金 1200）、 兼职员工\n  （P01，“赵强”，时薪 60，工时 100）。用一个循环输出每人的工资条，再调用 total 输出工资总额，\n\n  最后找出月工资最高的员工并输出其工资条。\n\n 5. 画出上述设计的 UML 类图，标出类、接口、属性、方法以及它们之间的继承和实现关系。",
    "answer": "",
    "explanation": "## 2. 员工：接口统一入口，子类各自算工资\n\n代码：[PayrollTest.java](综合作业代码/PayrollTest.java)。关系图：\n\n```text\n                 «interface» Payable\n           + monthlyPay(): double\n           + payslip(): String\n                       △ 实现\n                       │\n              «abstract» Employee\n      - id: String, - name: String\n      + Employee(id: String, name: String)\n      + payslip(): String\n      ~ category(): String {abstract}\n                       △ 继承\n                ┌──────┴──────┐\n       FullTimeEmployee    PartTimeEmployee\n       - baseSalary        - hourlyRate\n       - bonus             - hours\n       + FullTimeEmployee(...)  + PartTimeEmployee(...)\n       + monthlyPay()      + monthlyPay()\n       ~ category()        ~ category()\n```\n\n`+` 表示 public，`-` 表示 private，`~` 表示包访问权限。接口定义的是“能计算月工资并生成工资条”；抽象类保存所有员工共有的工号姓名和工资条模板；具体子类决定类别和月工资。虽然 `payslip()` 写在父类中，调用 `monthlyPay()` 和 `category()` 时仍按实际对象动态分派。\n\n全职工资分别为 `8000+2500=10500`、`7000+1200=8200`；兼职前 80 小时 `80×60=4800`，超出 20 小时 `20×60×1.5=1800`，合计 6600。总额 25300，最高为 E01 的 10500。`total(Payable[] list)` 不需要知道具体员工类别。比较工资时从第一个元素初始化最高项；题目提供非空数组，若推广到允许空数组的系统，要另行约定空数组行为。\n\n完整参考代码：\n\n```java\ninterface Payable {\n    double monthlyPay();\n    String payslip();\n}\n\nabstract class Employee implements Payable {\n    private String id, name;\n    public Employee(String id, String name) { this.id = id; this.name = name; }\n    abstract String category();\n    @Override public String payslip() {\n        return String.format(\"%s %s %s %.2f\", id, name, category(), monthlyPay());\n    }\n}\n\nclass FullTimeEmployee extends Employee {\n    private double baseSalary, bonus;\n    public FullTimeEmployee(String id, String name, double baseSalary, double bonus) {\n        super(id, name); this.baseSalary = baseSalary; this.bonus = bonus;\n    }\n    @Override public double monthlyPay() { return baseSalary + bonus; }\n    @Override String category() { return \"全职\"; }\n}\n\nclass PartTimeEmployee extends Employee {\n    private double hourlyRate;\n    private int hours;\n    public PartTimeEmployee(String id, String name, double hourlyRate, int hours) {\n        super(id, name); this.hourlyRate = hourlyRate; this.hours = hours;\n    }\n    @Override public double monthlyPay() {\n        return Math.min(hours, 80) * hourlyRate + Math.max(hours - 80, 0) * hourlyRate * 1.5;\n    }\n    @Override String category() { return \"兼职\"; }\n}\n\npublic class PayrollTest {\n    static double total(Payable[] list) {\n        double sum = 0;\n        for (Payable item : list) sum += item.monthlyPay();\n        return sum;\n    }\n    public static void main(String[] args) {\n        Payable[] list = {\n            new FullTimeEmployee(\"E01\", \"王芳\", 8000, 2500),\n            new FullTimeEmployee(\"E02\", \"孙磊\", 7000, 1200),\n            new PartTimeEmployee(\"P01\", \"赵强\", 60, 100)\n        };\n        Payable highest = list[0];\n        for (Payable employee : list) {\n            System.out.println(employee.payslip());\n            if (employee.monthlyPay() > highest.monthlyPay()) highest = employee;\n        }\n        System.out.printf(\"工资总额：%.2f%n\", total(list));\n        System.out.println(\"最高工资：\" + highest.payslip());\n    }\n}\n\n```\n\n一次实测输出：\n\n```text\nE01 王芳 全职 10500.00\n\nE02 孙磊 全职 8200.00\n\nP01 赵强 兼职 6600.00\n\n工资总额：25300.00\n\n最高工资：E01 王芳 全职 10500.00\n\n\n```",
    "origin": "本次整理：代码已在 Java 21 编译运行",
    "reference": "资料/work-code.html#q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "work-code-3",
    "source": "综合作业",
    "number": "3",
    "kind": "编程题",
    "question": "3. 银行账户与自定义异常\n\n设计一个简单的银行账户程序，练习异常的定义、抛出、声明和捕获：\n\n  1. 定义受检异常类 InsufficientBalanceException（继承 Exception），包含私有属性 shortage\n\n   （double）， 表示还差多少钱；构造器接收异常信息和差额，并提供 getShortage() 方法。\n\n 2. 定义类 BankAccount，包含私有属性户名 owner（String）和余额 balance（double），以及：\n\n     带参构造器；getBalance() 方法返回余额；\n\n      void deposit(double amount)：存款，若 amount ≤ 0，抛出 IllegalArgumentException；\n\n      void withdraw(double amount) throws InsufficientBalanceException：取款，若余额不\n   足， 抛出 InsufficientBalanceException，并给出差额，余额保持不变。\n\n 3. 编写主类 BankTest：为户名“陈晨”开户，初始余额 500 元；依次存入 300 元、取出 200 元、取出\n\n   1000 元、存入 -50 元。 每一步操作都要用 try-catch 处理可能出现的异常并输出提示信息（取款失败\n\n  时输出差额），并用 finally 在每一步操作之后输出当前余额。\n\n 4. 简要回答：为什么 withdraw 的方法头必须写 throws InsufficientBalanceException， 而\n\n    deposit 不必写 throws IllegalArgumentException？",
    "answer": "",
    "explanation": "## 3. 银行账户：先检查，再修改；异常区分受检与非受检\n\n代码：[BankTest.java](综合作业代码/BankTest.java)。余额从 500 出发，存 300 后为 800；取 200 后为 600；再取 1000 时抛异常，差额为 `1000-600=400`，余额仍为 600；存入 -50 抛 IllegalArgumentException，余额仍为 600。每次 `finally` 都显示当时余额。\n\n`InsufficientBalanceException extends Exception` 而不是 RuntimeException，因此属于受检异常。`withdraw` 内部没有捕获它，方法声明要写 `throws InsufficientBalanceException`；调用者再选择捕获或继续声明。`IllegalArgumentException` 属于 RuntimeException，属于非受检异常，编译器不强制声明，但调用者仍然可以捕获。\n\n关键不是“任何异常都必须 throws”，而是按异常类型和方法体能否向外传播来判断。抛出前先比较余额，保证失败时不扣款。示例依题目要求演示存款非法和取款余额不足，若用于真实业务，还需明确非正数取款等输入的业务规则。\n\n完整参考代码：\n\n```java\nclass InsufficientBalanceException extends Exception {\n    private final double shortage;\n    public InsufficientBalanceException(String message, double shortage) {\n        super(message); this.shortage = shortage;\n    }\n    public double getShortage() { return shortage; }\n}\n\nclass BankAccount {\n    private String owner;\n    private double balance;\n    public BankAccount(String owner, double balance) { this.owner = owner; this.balance = balance; }\n    public double getBalance() { return balance; }\n    public void deposit(double amount) {\n        if (amount <= 0) throw new IllegalArgumentException(\"存款金额必须大于 0\");\n        balance += amount;\n    }\n    public void withdraw(double amount) throws InsufficientBalanceException {\n        if (amount > balance) throw new InsufficientBalanceException(\"余额不足\", amount - balance);\n        balance -= amount;\n    }\n}\n\npublic class BankTest {\n    public static void main(String[] args) {\n        BankAccount account = new BankAccount(\"陈晨\", 500);\n        try { account.deposit(300); System.out.println(\"存款 300 成功\"); }\n        catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }\n        finally { System.out.println(\"余额：\" + account.getBalance()); }\n        try { account.withdraw(200); System.out.println(\"取款 200 成功\"); }\n        catch (InsufficientBalanceException e) { System.out.println(e.getMessage() + \"，差额：\" + e.getShortage()); }\n        finally { System.out.println(\"余额：\" + account.getBalance()); }\n        try { account.withdraw(1000); System.out.println(\"取款 1000 成功\"); }\n        catch (InsufficientBalanceException e) { System.out.println(e.getMessage() + \"，差额：\" + e.getShortage()); }\n        finally { System.out.println(\"余额：\" + account.getBalance()); }\n        try { account.deposit(-50); System.out.println(\"存款成功\"); }\n        catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }\n        finally { System.out.println(\"余额：\" + account.getBalance()); }\n    }\n}\n\n```\n\n一次实测输出：\n\n```text\n存款 300 成功\n\n余额：800.0\n\n取款 200 成功\n\n余额：600.0\n\n余额不足，差额：400.0\n\n余额：600.0\n\n存款金额必须大于 0\n\n余额：600.0\n\n\n```",
    "origin": "本次整理：代码已在 Java 21 编译运行",
    "reference": "资料/work-code.html#q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "work-code-4",
    "source": "综合作业",
    "number": "4",
    "kind": "编程题",
    "question": "4. 多窗口售票（多线程与同步）\n\n某场演出共有 30 张票，由 3 个售票窗口同时出售。用多线程模拟售票过程：\n\n  1. 定义类 TicketOffice 实现 Runnable 接口，用私有属性 tickets 记录剩余票数（初值 30）， sold\n\n  记录已售出的总张数。在 run() 中循环售票，每次卖出一张， 输出“窗口名 卖出第 n 号票”（n 从 1 开\n\n  始编号），票卖完后结束循环。\n\n 2. 3 个窗口线程共享同一个 TicketOffice 对象，线程名分别为“窗口1”“窗口2”“窗口3”。 用\n    synchronized 保证同一张票不会被卖两次，也不会卖出超过 30 张。\n\n 3. 主线程启动 3 个线程后，用 join() 等待它们全部结束，然后输出“售票结束，共售出 X 张”。\n\n 4. 简要回答：如果去掉 synchronized，可能出现什么问题？为什么？",
    "answer": "",
    "explanation": "## 4. 售票：三个线程必须共享同一份状态与同一把锁\n\n代码：[TicketOfficeTest.java](综合作业代码/TicketOfficeTest.java)。三个 Thread 的构造器都接收同一个 `office`；因此它们共享 tickets、sold 和 `synchronized(this)` 对应的锁。检查剩余票数、减库存、增加已售数和输出编号都位于同一个临界区。若每个窗口各自创建 TicketOffice，则会得到三份库存，即使每个对象内部加锁，也不能保证总共只卖 30 张。\n\n```text\n窗口1 ─┐\n窗口2 ─┼─→ 同一个 TicketOffice ─→ 同一把 this 锁 ─→ 检查 + 扣减 + 编号\n窗口3 ─┘\n```\n\n如果移除同步，两个线程可能同时读到剩余一张，并各自通过检查；`tickets--` 和 `sold++` 也包含读、计算、写，并非整个操作天然原子，可能丢失更新、重复编号或超卖。主线程先 start 三个窗口，再 join 三次，确保全部结束后统计。join 正常返回也建立相应的可见性关系，所以随后读取 sold 能看到已结束线程的更新。不同次运行各窗口取得票的分配不固定；可能一个窗口占据大部分甚至全部票，不影响总量正确性。\n\n完整参考代码：\n\n```java\nclass TicketOffice implements Runnable {\n    private int tickets = 30;\n    private int sold = 0;\n\n    @Override public void run() {\n        while (true) {\n            synchronized (this) {\n                if (tickets == 0) break;\n                tickets--;\n                sold++;\n                System.out.println(Thread.currentThread().getName() + \" 卖出第 \" + sold + \" 号票\");\n            }\n        }\n    }\n    public int getSold() { return sold; }\n}\n\npublic class TicketOfficeTest {\n    public static void main(String[] args) throws InterruptedException {\n        TicketOffice office = new TicketOffice();\n        Thread a = new Thread(office, \"窗口1\");\n        Thread b = new Thread(office, \"窗口2\");\n        Thread c = new Thread(office, \"窗口3\");\n        a.start(); b.start(); c.start();\n        a.join(); b.join(); c.join();\n        System.out.println(\"售票结束，共售出 \" + office.getSold() + \" 张\");\n    }\n}\n\n```\n\n一次实测输出：\n\n```text\n窗口1 卖出第 1 号票\n\n窗口1 卖出第 2 号票\n\n窗口3 卖出第 3 号票\n\n窗口3 卖出第 4 号票\n\n窗口3 卖出第 5 号票\n\n窗口3 卖出第 6 号票\n\n窗口3 卖出第 7 号票\n\n窗口3 卖出第 8 号票\n\n窗口3 卖出第 9 号票\n\n窗口3 卖出第 10 号票\n\n窗口3 卖出第 11 号票\n\n窗口3 卖出第 12 号票\n\n窗口3 卖出第 13 号票\n\n窗口3 卖出第 14 号票\n\n窗口3 卖出第 15 号票\n\n窗口3 卖出第 16 号票\n\n窗口3 卖出第 17 号票\n\n窗口3 卖出第 18 号票\n\n窗口3 卖出第 19 号票\n\n窗口3 卖出第 20 号票\n\n窗口3 卖出第 21 号票\n\n窗口3 卖出第 22 号票\n\n窗口3 卖出第 23 号票\n\n窗口3 卖出第 24 号票\n\n窗口3 卖出第 25 号票\n\n窗口3 卖出第 26 号票\n\n窗口3 卖出第 27 号票\n\n窗口3 卖出第 28 号票\n\n窗口3 卖出第 29 号票\n\n窗口3 卖出第 30 号票\n\n售票结束，共售出 30 张\n\n\n```",
    "origin": "本次整理：代码已在 Java 21 编译运行",
    "reference": "资料/work-code.html#q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-1-1",
    "source": "历年题库 编程题 3.1 2013   12    年  月试卷编程题（3 题）",
    "number": "1",
    "kind": "编程题",
    "question": "题目： 设计并实现一个 Book 类，代表一本书，包括如下属性：书的代码（字符串\n类型）、书的名称（字符串类型）、书的类别（字符串类型）、书的总页数（整型）和\n\n书的价格（单精度浮点型）。仅提供一个构造器，且带参数，利用它可以给新创建对\n\n象的实例变量赋值；对这些属性进行封装，并提供必要的访问方法；为该类提供一\n个可以输出书的所有信息的方法；使该类成为主类，在主方法中创建一个 Book 对\n象，其信息可以任意指定，调用其方法输出该书的所有信息。",
    "answer": "",
    "explanation": "解析：\n\n  封装要求： 5 个属性全部声明为 private ，分别提供对应的 getXXX  /\n    setXXX 方法。\n  构造器要求： “仅提供一个构造器，且带参数”，因此只写一个 5 参构造器，不\n  要额外添加无参构造器。\n\n  易错点： 价格为 float 类型，传入字面量时需加后缀 f （如 59.5f ）。\n\npublic class Book {\n    private String code;\n    private String name;\n    private String category;\n    private int pages;\n    private float price;\n\n    public Book(String code, String name, String category, int\npages, float price) {\n        this.code = code;\n        this.name = name;\n        this.category = category;\n        this.pages = pages;\n        this.price = price;\n    }\n\n    public String getCode() { return code; }\n    public void setCode(String code) { this.code = code; }\n\n    public String getName() { return name; }\n    public void setName(String name) { this.name = name; }\n\n    public String getCategory() { return category; }\n    public void setCategory(String category) { this.category =\ncategory; }\n\n    public int getPages() { return pages; }\n    public void setPages(int pages) { this.pages = pages; }\n\n    public float getPrice() { return price; }\n    public void setPrice(float price) { this.price = price; }\n\n    public void printInfo() {\n       System.out.println(\"书的代码：\" + code);\n       System.out.println(\"书的名称：\" + name);\n       System.out.println(\"书的类别：\" + category);\n       System.out.println(\"书的总页数：\" + pages);\n       System.out.println(\"书的价格：\" + price);\n    }\n\n    public static void main(String[] args) {\n        Book book = new Book(\"ISBN-001\", \"Java程序设计\", \"计算机\",\n380, 59.5f);\n\n          book.printInfo();\n      }\n  }\n\n2. 设计并实现 My3DGraphic 及其子类与接口 I （15 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2013-2016.html#c1-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-1-2",
    "source": "历年题库 编程题 3.1 2013   12    年  月试卷编程题（3 题）",
    "number": "2",
    "kind": "编程题",
    "question": "题目： 设计并实现一个 My3DGraphic 类，这是一个基类，包括两个基本属性，分\n别是图形的表面颜色 surfaceColor 和图形的填充颜色 fillColor （都为字符串\n类型），为其提供一个 print() 方法，用于输出表面的颜色和填充颜色。\nMy3DGraphic 类有两个子类，分别是立方体类 MyCube 和球类 MySphere ，其中\n立方体类包括基本属性长 rLong （单精度浮点型），使用方法 float\ncalVolume() 计算立方体的体积，使用方法 float calArea() 计算立方体的表\n面积；球类包括基本属性 radius （单精度浮点型），也可以通过上述两个同名方法\n计算其体积和表面积。为每个类仅提供一个构造器，且带参数，利用它可以给各自\n的实例变量赋值。进一步的要求是，MyCube 和 MySphere 类都实现了接口 I ，\n接口 I 中对 calArea() 和 calVolume() 方法进行了声明。使 My3DGraphic 类\n成为主类，在主方法中创建一个“黑面白心”的球对象和一个“红面蓝心”的立方体对象\n（属性值任意），输出各自对象的表面颜色和填充颜色，计算各自对象的体积和表面\n\n积并输出。",
    "answer": "",
    "explanation": "解析：\n\n  继承与构造器链： 父类 My3DGraphic 仅提供带参构造器（无无参构造器），因\n  此子类 MyCube 和 MySphere 构造器第一行必须显式调用\n    super(surfaceColor, fillColor) 。\n\n  接口实现权限： 接口方法默认 public ，子类实现 calVolume() 和\n    calArea() 必须加 public 。\n  易错点： 球体积公式 𝑉= 4 𝜋𝑟3 ，在 Java 中切勿写成 4 / 3 （整数除法得                                      3\n    1 ），应写成 4.0f / 3.0f 。\n\n  interface I {\n      float calArea();\n      float calVolume();\n  }\n\n  public class My3DGraphic {\n      protected String surfaceColor;\n      protected String fillColor;\n\n    public My3DGraphic(String surfaceColor, String fillColor) {\n        this.surfaceColor = surfaceColor;\n        this.fillColor = fillColor;\n    }\n\n    public void print() {\n       System.out.println(\"表面颜色：\" + surfaceColor + \"，填充颜\n色：\" + fillColor);\n    }\n\n    public static void main(String[] args) {\n        MySphere sphere = new MySphere(\"黑色\", \"白色\", 3.0f);\n        MyCube cube = new MyCube(\"红色\", \"蓝色\", 2.0f);\n\n        sphere.print();\n       System.out.println(\"球体体积：\" + sphere.calVolume() + \"，表\n面积：\" + sphere.calArea());\n\n        cube.print();\n       System.out.println(\"立方体体积：\" + cube.calVolume() + \"，表\n面积：\" + cube.calArea());\n    }\n}\n\nclass MyCube extends My3DGraphic implements I {\n    private float rLong;\n\n    public MyCube(String surfaceColor, String fillColor, float\nrLong) {\n        super(surfaceColor, fillColor);\n        this.rLong = rLong;\n    }\n\n    @Override\n    public float calVolume() {\n        return rLong * rLong * rLong;\n    }\n\n    @Override\n    public float calArea() {\n        return 6 * rLong * rLong;\n    }\n}\n\n  class MySphere extends My3DGraphic implements I {\n      private float radius;\n\n      public MySphere(String surfaceColor, String fillColor, float\n  radius) {\n          super(surfaceColor, fillColor);\n          this.radius = radius;\n      }\n\n      @Override\n      public float calVolume() {\n          return (float) (4.0 / 3.0 * Math.PI * radius * radius *\n  radius);\n      }\n\n      @Override\n      public float calArea() {\n          return (float) (4.0 * Math.PI * radius * radius);\n      }\n  }\n\n3. Number 类与斐波那契三角 Triangle （10 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2013-2016.html#c1-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-1-3",
    "source": "历年题库 编程题 3.1 2013   12    年  月试卷编程题（3 题）",
    "number": "3",
    "kind": "编程题",
    "question": "题目： 设计类 Number ，包含一个整型实例变量 value 和一个 boolean 型实例\n变量 isEven （表示 value 的奇偶性）。设计一个主类 Triangle ，其中定义一个\n命名常量 LENGTH 表示深度值（取值为 1000），计算该深度的三角（每一行是一个\nFibonacci 序列，该序列的前两个值是 1，后面每一项是前两项之和，条件是 j <=\ni ），把三角的每一行数据存放于合适长度的数组中（该数组每个元素指向一个\nNumber 对象，该对象的 value 存放相应数据的取值，isEven 存放 value 的奇\n\n偶性），用数组的数组来实现该三角，设计一个方法来打印数组中的数据（忽略其奇\n\n偶性），利用主方法测试该类的正确性。",
    "answer": "",
    "explanation": "解析：\n\n  命名常量： 用 public static final int LENGTH = 1000; 定义。\n\n  不规则二维数组（数组的数组）： 第 i 行（0 <= i < LENGTH ）的长度为 i\n    + 1 ，先 new Number[LENGTH][] ，再逐行 new Number[i + 1] ，且每个元\n  素都必须 new Number(val) 实例化。\n\n  数值说明： 题目规定 value 为 int 且 LENGTH = 1000 ，当 j >= 46 时\n    int 会发生溢出，属于原题设定；代码按题意使用 int 并在 isEven 中判断\n\n  value % 2 == 0 。\n\nclass Number {\n    int value;\n    boolean isEven;\n\n    public Number(int value) {\n        this.value = value;\n        this.isEven = (value % 2 == 0);\n    }\n}\n\npublic class Triangle {\n    public static final int LENGTH = 1000;\n\n    public static Number[][] buildTriangle(int length) {\n        Number[][] tri = new Number[length][];\n        for (int i = 0; i < length; i++) {\n            tri[i] = new Number[i + 1];\n            for (int j = 0; j <= i; j++) {\n                int val = (j == 0 || j == 1)\n                        ? 1\n                        : tri[i][j - 1].value + tri[i][j -\n2].value;\n                tri[i][j] = new Number(val);\n            }\n        }\n        return tri;\n    }\n\n    public static void printTriangle(Number[][] tri) {\n        for (int i = 0; i < tri.length; i++) {\n            for (int j = 0; j < tri[i].length; j++) {\n                System.out.print(tri[i][j].value + (j ==\ntri[i].length - 1 ? \"\" : \" \"));\n            }\n            System.out.println();\n        }\n    }\n\n    public static void main(String[] args) {\n        Number[][] tri = buildTriangle(LENGTH);\n        printTriangle(tri);\n\n      }\n  }",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2013-2016.html#c1-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-2-1",
    "source": "历年题库 编程题 3.2 2015    年试卷编程题（3 题）",
    "number": "1",
    "kind": "编程题",
    "question": "题目： 实现一个 City 类，表示城市，该类中的域为仅有的两个私有实例变量（单\n精度浮点类型），用来表示该城市的位置坐标，不提供任何构造器，该类仅有五个方\n法，分别是：两个方法用来读取该城市的 x 坐标和 y 坐标，一个方法利用参数设\n定该城市的 x 坐标和 y 坐标，一个无参方法计算该城市与原点的距离（单精度浮\n点类型），一个名复用的方法计算该城市与参数（单精度浮点类型）表示的点的距离\n（单精度浮点类型）；要求 City 类实现一个接口 I ，并且 City 类中的五个方法\n都在 I 中声明。再实现一个用于测试的主类 TestCity ，在其主方法中创建 1000\n个 City 对象（位置可任意），并存储在一个数组中，利用接口 I 定义一个引用指\n向该数组对象，利用该引用访问有关方法计算该数组中每个城市与原点的距离和并\n输出；将该数组理解为旅行路线，计算从起点（数组中第 0 个元素）城市到终点城\n市（数组中第 999 个元素）间的旅行路线长度并输出（所有距离的计算要求通过对\nCity 类中的方法调用完成）。写出这三个类型的实现代码。",
    "answer": "",
    "explanation": "解析：\n\n  数组协变与接口引用： City 实现了 I ，故 City[] 可以向上转型赋给 I[]\n  （I[] cities = new City[1000]; ），通过 cities[i] 即可多态调用接口\n    I 中声明的五个方法。\n\n  方法重载（名复用）： distance() 计算到原点距离，distance(float px,\n    float py) 计算到指定点 (px, py) 的距离。\n\n  构造器要求： City 不显式提供任何构造器，自动使用默认无参构造器，再用\n    setXY(x, y) 设置坐标。\n\n  interface I {\n      float getX();\n      float getY();\n      void setXY(float x, float y);\n      float distance();\n      float distance(float px, float py);\n  }\n\n  class City implements I {\n\n    private float x;\n    private float y;\n\n    @Override\n    public float getX() { return x; }\n\n    @Override\n    public float getY() { return y; }\n\n    @Override\n    public void setXY(float x, float y) {\n        this.x = x;\n        this.y = y;\n    }\n\n    @Override\n    public float distance() {\n        return (float) Math.sqrt(x * x + y * y);\n    }\n\n    @Override\n    public float distance(float px, float py) {\n        float dx = x - px;\n        float dy = y - py;\n        return (float) Math.sqrt(dx * dx + dy * dy);\n    }\n}\n\npublic class TestCity {\n    public static void main(String[] args) {\n        City[] cityArr = new City[1000];\n        for (int i = 0; i < cityArr.length; i++) {\n            cityArr[i] = new City();\n            cityArr[i].setXY(i * 1.0f, i * 2.0f);\n        }\n\n        I[] cities = cityArr;\n        float sumOrigin = 0.0f;\n        for (int i = 0; i < cities.length; i++) {\n            sumOrigin += cities[i].distance();\n        }\n       System.out.println(\"各城市与原点的距离和：\" + sumOrigin);\n\n        float routeLength = 0.0f;\n\n          for (int i = 0; i < cities.length - 1; i++) {\n              routeLength += cities[i].distance(cities[i +\n  1].getX(), cities[i + 1].getY());\n          }\n        System.out.println(\"旅行路线总长度：\" + routeLength);\n      }\n  }\n\n2.    UML 根据      类图实现 Student 与 Test （15 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2013-2016.html#c2-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-2-2",
    "source": "历年题库 编程题 3.2 2015    年试卷编程题（3 题）",
    "number": "2",
    "kind": "编程题",
    "question": "题目： 给出类图对应的 Java 程序实现：\n\n    Student 类：私有属性 studentName: String 、studentID: String 、\n    studentUniversity: String 、credit: int 、score: float ；公有构造\n  器 Student(String studentID, String studentName, String\n    studentUniversity, int credit, float score) ；公有访问方法\n    getID/setID 、getName/setName 、getUniversity/setUniversity 、\n    getScore/setScore 、getCredit/setCredit 以及 print() 方法输出所有\n  实例变量的值。\n\n    Test 主类：在 main 方法中创建一个学生对象（信息任意指定），调用其方法\n\n  输出该学生的所有信息。",
    "answer": "",
    "explanation": "解析：\n\n  严格对照 UML 签名： 注意构造器参数顺序为 (studentID, studentName,\n    studentUniversity, credit, score) ，方法名分别为 getID / setID 等\n  （大小写与类图完全一致）。\n\n  class Student {\n      private String studentName;\n      private String studentID;\n      private String studentUniversity;\n      private int credit;\n      private float score;\n\n      public Student(String studentID, String studentName, String\n  studentUniversity, int credit, float score) {\n          this.studentID = studentID;\n          this.studentName = studentName;\n          this.studentUniversity = studentUniversity;\n\n          this.credit = credit;\n          this.score = score;\n      }\n\n      public String getID() { return studentID; }\n      public void setID(String id) { this.studentID = id; }\n\n      public String getName() { return studentName; }\n      public void setName(String name) { this.studentName = name; }\n\n      public String getUniversity() { return studentUniversity; }\n      public void setUniversity(String u) { this.studentUniversity\n  = u; }\n\n      public float getScore() { return score; }\n      public void setScore(float score) { this.score = score; }\n\n      public int getCredit() { return credit; }\n      public void setCredit(int credit) { this.credit = credit; }\n\n      public void print() {\n         System.out.println(\"学号：\" + studentID);\n         System.out.println(\"姓名：\" + studentName);\n         System.out.println(\"学校：\" + studentUniversity);\n         System.out.println(\"已修学分：\" + credit);\n         System.out.println(\"高考总分：\" + score);\n      }\n  }\n\n  public class Test {\n      public static void main(String[] args) {\n          Student s = new Student(\"2024001\", \"张三\", \"南京理工大学\",\n  35, 620.5f);\n          s.print();\n      }\n  }\n\n3. 随机行长斐波那契不规则二维数组（10 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2013-2016.html#c2-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-2-3",
    "source": "历年题库 编程题 3.2 2015    年试卷编程题（3 题）",
    "number": "3",
    "kind": "编程题",
    "question": "题目： 设计类 Number ，包含一个整型实例变量 value 和一个 boolean 型实例\n变量 isEven （表示 value 的奇偶性）。设计一个主类 Triangle ，在主方法中利\n\n用命令行传递过来的参数作为深度值，计算该深度的二维不规则数组（每一行是一\n个 Fibonacci 序列，前两个值是 1，后面每一项是前两项之和，每一行元素数目为\n[0, 10) 上均匀分布的随机整数），把每一行数据存放于合适长度的数组中（每个\n元素持有一个 Number 对象），设计一个方法按自然的行列顺序打印数组中的数据\n（忽略其奇偶性），利用主方法测试该类的正确性。",
    "answer": "",
    "explanation": "解析：\n\n  命令行参数解析： 使用 Integer.parseInt(args[0]) 获取深度值（同时可做\n  参数检查）。\n\n  边界情况： Random.nextInt(10) 可能返回 0 ，表示该行有 0 个元素，循环\n    for (int j = 0; j < cols; j++) 自然兼容 cols == 0 而不越界。\n\n  import java.util. Random;\n\n  class Number {\n      int value;\n      boolean isEven;\n\n      public Number(int value) {\n          this.value = value;\n          this.isEven = (value % 2 == 0);\n      }\n  }\n\n  public class Triangle {\n      public static Number[][] createArray(int depth) {\n          Random rand = new Random();\n          Number[][] arr = new Number[depth][];\n          for (int i = 0; i < depth; i++) {\n              int len = rand.nextInt(10); // [0, 10)\n              arr[i] = new Number[len];\n              for (int j = 0; j < len; j++) {\n                  int val = (j == 0 || j == 1)\n                          ? 1\n                          : arr[i][j - 1].value + arr[i][j -\n  2].value;\n                  arr[i][j] = new Number(val);\n              }\n          }\n          return arr;\n      }\n\n      public static void printArray(Number[][] arr) {\n          for (int i = 0; i < arr.length; i++) {\n              for (int j = 0; j < arr[i].length; j++) {\n                  System.out.print(arr[i][j].value + (j ==\n  arr[i].length - 1 ? \"\" : \" \"));\n              }\n              System.out.println();\n          }\n      }\n\n      public static void main(String[] args) {\n          int depth = args.length > 0 ? Integer.parseInt(args[0]) :\n  8;\n          Number[][] arr = createArray(depth);\n          printArray(arr);\n      }\n  }",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2013-2016.html#c2-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-3-1",
    "source": "历年题库 编程题 3.3 2016    年试卷编程题（3 题）",
    "number": "1",
    "kind": "编程题",
    "question": "题目： 编写程序读入一系列整数，当输入 0 时结束，输出这一系列整数的最大值\n和最大值的个数。（如输入 3 5 2 5 5 5 0 ，程序输出：最大值是 5，5 的个数是\n4 ）",
    "answer": "",
    "explanation": "解析：\n\n  单次扫描法（无需数组）： 维护当前最大值 max 与计数器 count 。读入第一\n  个非零数时初始化 max = num; count = 1; ；后续每读入一个非零数 num ：\n  若 num > max ，则更新 max = num; count = 1; ；若 num == max ，则\n    count++ 。\n\n  易错点： 不要把 max 初始化为 0 ，否则当所有输入均为负数时结果会出错。\n\n  import java.util. Scanner;\n\n  public class MaxCounter {\n      public static void main(String[] args) {\n          Scanner sc = new Scanner(System.in);\n          int num = sc.nextInt();\n          if (num == 0) {\n\n           System.out.println(\"未输入有效非零整数。\");\n              return;\n          }\n          int max = num;\n          int count = 1;\n          while ((num = sc.nextInt()) != 0) {\n              if (num > max) {\n                  max = num;\n                  count = 1;\n              } else if (num == max) {\n                  count++;\n              }\n          }\n         System.out.println(\"最大值是 \" + max + \"，\" + max + \" 的个数\n 是 \" + count);\n      }\n  }\n\n                UML2. Rectangle2D 类设计与                  类图（15 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2013-2016.html#c3-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-3-2",
    "source": "历年题库 编程题 3.3 2016    年试卷编程题（3 题）",
    "number": "2",
    "kind": "编程题",
    "question": "题目： 实现一个矩形类名为 Rectangle2D ，其中：\n\n  私有双精度浮点类型 x , y 表示矩形的坐标；\n\n  私有双精度浮点类型变量 width 和 height 表示边的长度；\n\n  采用无参构造器，将实例变量设置为默认值；\n\n  采用指定所有私有域的构造器；\n\n  所有访问和设置域的方法；\n\n  返回矩形周长的方法 getPerimter() （注：按原题拼写，或同时留意\n    getPerimeter() ）；\n\n  返回矩形面积的方法 getArea() 。\n\n要求：① 用 UML 表示这个类；② 建立一个测试类，创建两个对象，一个采用无参\n构造器，一个采用参数为 6（width ）和 4（height ）的有参构造器，输出每个\n对象的周长和面积。",
    "answer": "",
    "explanation": "解析：\n\n  题目测试要求“参数为 6（width）和 4（height）的有参构造器”，因此除了无参\n  构造器和 4 参构造器外，建议重载一个 2 参构造器 Rectangle2D(double\n    width, double height) ，或在测试中传入 (0, 0, 6, 4) 。\n\n① UML 类图：\n\n                     Rectangle2D\n\n    -x: double\n    -y: double\n   -width: double\n   -height: double\n\n   +Rectangle2D()\n   +Rectangle2D(width: double, height: double)\n   +Rectangle2D(x: double, y: double, width: double, height: double)\n   +getX() : : double\n   +setX(x: double) : : void\n   +getY() : : double\n   +setY(y: double) : : void\n   +getWidth() : : double\n   +setWidth(width: double) : : void\n   +getHeight() : : double\n   +setHeight(height: double) : : void\n   +getPerimter() : : double\n   +getArea() : : double\n\n② Java 实现代码：\n\n  class Rectangle2D {\n      private double x;\n      private double y;\n      private double width;\n      private double height;\n\n      public Rectangle2D() {\n          this(0.0, 0.0, 0.0, 0.0);\n      }\n\n      public Rectangle2D(double width, double height) {\n          this(0.0, 0.0, width, height);\n      }\n\n      public Rectangle2D(double x, double y, double width, double\n  height) {\n          this.x = x;\n          this.y = y;\n          this.width = width;\n          this.height = height;\n      }\n\n      public double getX() { return x; }\n      public void setX(double x) { this.x = x; }\n\n      public double getY() { return y; }\n      public void setY(double y) { this.y = y; }\n\n      public double getWidth() { return width; }\n      public void setWidth(double width) { this.width = width; }\n\n      public double getHeight() { return height; }\n      public void setHeight(double height) { this.height = height;\n  }\n\n      public double getPerimter() {\n          return 2 * (width + height);\n      }\n\n      public double getArea() {\n          return width * height;\n      }\n  }\n\n  public class TestRectangle2D {\n      public static void main(String[] args) {\n          Rectangle2D r1 = new Rectangle2D();\n          Rectangle2D r2 = new Rectangle2D(6, 4);\n          System.out.println(\"r1 周长=\" + r1.getPerimter() + \"，面积\n  =\" + r1.getArea());\n          System.out.println(\"r2 周长=\" + r2.getPerimter() + \"，面积\n  =\" + r2.getArea());\n      }\n  }\n\n3. 实现 ComparableRectangle2D 比较两个矩形面积（15 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2013-2016.html#c3-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-3-3",
    "source": "历年题库 编程题 3.3 2016    年试卷编程题（3 题）",
    "number": "3",
    "kind": "编程题",
    "question": "题目： 根据上题建立的类 Rectangle2D 和类图（ComparableRectangle2D 继承\nRectangle2D 并实现 Comparable 接口中的 +compareTo(obj: Object): int ）\n编写代码，并建立一个测试类 Test 比较两个矩形的面积。\n\n【本题引用的上一题题干】\n题目： 实现一个矩形类名为 Rectangle2D ，其中：\n\n  私有双精度浮点类型 x , y 表示矩形的坐标；\n\n  私有双精度浮点类型变量 width 和 height 表示边的长度；\n\n  采用无参构造器，将实例变量设置为默认值；\n\n  采用指定所有私有域的构造器；\n\n  所有访问和设置域的方法；\n\n  返回矩形周长的方法 getPerimter() （注：按原题拼写，或同时留意\n    getPerimeter() ）；\n\n  返回矩形面积的方法 getArea() 。\n\n要求：① 用 UML 表示这个类；② 建立一个测试类，创建两个对象，一个采用无参\n构造器，一个采用参数为 6（width ）和 4（height ）的有参构造器，输出每个\n对象的周长和面积。",
    "answer": "",
    "explanation": "解析：\n\n  ComparableRectangle2D 通过 extends Rectangle2D implements\n  Comparable 实现继承与接口实现。\n\n  compareTo(Object obj) 中将 obj 强转为 Rectangle2D 后比较\n  this.getArea() 与 other.getArea() ，大则返回 1 ，小则返回 -1 ，相等\n 返回 0 。\n\n// 复用上题 Rectangle2D 类\nclass ComparableRectangle2D extends Rectangle2D implements\nComparable {\n    public ComparableRectangle2D() {\n        super();\n    }\n\n    public ComparableRectangle2D(double width, double height) {\n        super(width, height);\n    }\n\n    public ComparableRectangle2D(double x, double y, double\nwidth, double height) {\n        super(x, y, width, height);\n    }\n\n    @Override\n    public int compareTo(Object obj) {\n        Rectangle2D other = (Rectangle2D) obj;\n        if (this.getArea() > other.getArea()) {\n            return 1;\n        } else if (this.getArea() < other.getArea()) {\n            return -1;\n        } else {\n            return 0;\n        }\n    }\n}\n\npublic class Test {\n    public static void main(String[] args) {\n        ComparableRectangle2D r1 = new ComparableRectangle2D(6,\n4);\n        ComparableRectangle2D r2 = new ComparableRectangle2D(5,\n5);\n        int cmp = r1.compareTo(r2);\n        if (cmp > 0) {\n\n              System.out.println(\"r1 的面积大于 r2\");\n          } else if (cmp < 0) {\n              System.out.println(\"r1 的面积小于 r2\");\n          } else {\n              System.out.println(\"r1 和 r2 面积相等\");\n          }\n      }\n  }",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2013-2016.html#c3-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-4-1",
    "source": "历年题库 编程题 3.4 2017    年试卷编程题（3 题）",
    "number": "1",
    "kind": "编程题",
    "question": "题目：已知 cos x 的幂级数为：\ncos x = 1 - x²/2! + x⁴/4! - x⁶/6! + ⋯ + (-1)ⁿx²ⁿ/(2n)! + ⋯。\n要求在 Cosx 类中定义递归方法 float f(float x, int n)，计算级数通项，并在 main 中调用，计算 cos x 的值，精度达到 0.00001。\n输入输出示例：\n请输入弧度值：2.0\ncos(2.0) = -0.4161552\n\n公式按原 PDF 页面恢复。",
    "answer": "",
    "explanation": "解析：\n\n  递归递推关系： 第 0 项 𝑓(𝑥, 0) = 1；第 𝑛 项与第 𝑛−1 项的关系为：\n\n                                        −𝑥2\n                          𝑓(𝑥, 𝑛) = 𝑓(𝑥, 𝑛−1) ⋅\n                                     2𝑛(2𝑛−1)\n\n  这种递推写法避免了单独计算阶乘 (2n)! 导致的 int / long 溢出。\n\n  精度控制： 当某项绝对值 Math.abs(term) < 0.00001f 时停止累加（循环累\n  加所有绝对值 ≥0.00001 的项）。\n\n  import java.util. Scanner;\n\n  public class Cosx {\n      public static float f(float x, int n) {\n          if (n == 0) {\n\n              return 1.0f;\n          }\n          return f(x, n - 1) * (-1.0f) * x * x / (2 * n * (2 * n -\n  1));\n      }\n\n      public static void main(String[] args) {\n          Scanner sc = new Scanner(System.in);\n        System.out.print(\"请输入弧度值：\");\n          float x = sc.nextFloat();\n          float sum = 0.0f;\n          int n = 0;\n          float term = f(x, n);\n          while (Math.abs(term) >= 0.00001f) {\n              sum += term;\n              n++;\n              term = f(x, n);\n          }\n          System.out.println(\"cos(\" + x + \") = \" + sum);\n      }\n  }\n\n2. Teacher 类与主类 TeacherTest （12 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2017-2020.html#c4-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。",
    "image": "slides/exam-page-82.jpg",
    "imageInitiallyHidden": true
  },
  {
    "id": "exam-code-4-2",
    "source": "历年题库 编程题 3.4 2017    年试卷编程题（3 题）",
    "number": "2",
    "kind": "编程题",
    "question": "题目： 编写一个 Teacher 类，该类有 4 个私有属性，分别为 name 、age 、\neducation 、position ，除 age 属性的类型为 int 外，其余属性的类型均为\nString ，为该类定义一个带 4 个参数的构造器，对其属性进行初始化；为\nTeacher 类的私有属性提供必要的访问方法（getXXX 、setXXX ）；Teacher 类\n还有一个名为 introduction() 的公有方法，该方法返回一个包含 Teacher 所有\n属性信息的字符串，具体形式为：“大家好！我是 XXX，我今年 XXX 岁，学历\nXXX，目前职位是 XXX”。另外编写一个名为 TeacherTest 的主类，在其 main\n方法中创建 1 个 Teacher 类的对象，调用该对象的 introduction() 方法，并将\n返回结果输出到命令控制台。",
    "answer": "",
    "explanation": "解析：\n\n  典型的 JavaBean 封装题，注意字符串拼接格式与标点符号完全符合题目要\n  求。\n\n  class Teacher {\n      private String name;\n\n      private int age;\n      private String education;\n      private String position;\n\n      public Teacher(String name, int age, String education, String\n  position) {\n          this.name = name;\n          this.age = age;\n          this.education = education;\n          this.position = position;\n      }\n\n      public String getName() { return name; }\n      public void setName(String name) { this.name = name; }\n\n      public int getAge() { return age; }\n      public void setAge(int age) { this.age = age; }\n\n      public String getEducation() { return education; }\n      public void setEducation(String education) { this.education =\n  education; }\n\n      public String getPosition() { return position; }\n      public void setPosition(String position) { this.position =\n  position; }\n\n      public String introduction() {\n          return \"大家好！我是\" + name + \"，我今年\" + age + \"岁，学历\" +\n  education + \"，目前职位是\" + position;\n      }\n  }\n\n  public class TeacherTest {\n      public static void main(String[] args) {\n          Teacher t = new Teacher(\"李明\", 35, \"博士\", \"副教授\");\n          System.out.println(t.introduction());\n      }\n  }\n\n3. Animal 、Pet 、Cat 、Fish 与 TestAnimal （20 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2017-2020.html#c4-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-4-3",
    "source": "历年题库 编程题 3.4 2017    年试卷编程题（3 题）",
    "number": "3",
    "kind": "编程题",
    "question": "题目：\n① 给出图（2）中 3 个类和 1 个接口的实现代码：\n\n    Animal 类：#legs: int ，#Animal(legs: int) ，#walk(): String （返\n  回“这个动物用 XXX 条腿走路”），+getLegs(): int 。\n\n    <<interface>> Pet ：+play(): String 。\n\n    Cat 类（继承 Animal 、实现 Pet ）：-name: String ，+Cat(legs: int,\n    name: String) ，+getName(): String ，+play(): String （返回“XXX 爱\n  好抓老鼠”）。\n\n    Fish 类（继承 Animal 、实现 Pet ）：-name: String ，+Fish(legs: int,\n    name: String) ，+getName(): String ，+play(): String （返回“XXX 爱\n  好游泳”）。\n\n② 在主类 TestAnimal 的 main 方法中，创建一个类型为 Animal 、长度为 2 的\n数组，使数组的第 1 个元素引用一只名为“豆豆”的猫，数组的第 2 个元素引用一条\n名为“蓝宝石”的鱼。最后用 for 循环遍历该数组，向命令控制台输出分别调用数组\n元素 walk() 方法和 play() 方法的执行结果。",
    "answer": "",
    "explanation": "解析：\n\n  UML 访问符对应： # 表示 protected ，- 表示 private ，+ 表示\n    public 。\n\n  多态与接口强转： 数组类型为 Animal[] ，Animal 类本身没有声明 play()\n  方法，因此遍历调用 play() 时，需先判断 if (a instanceof Pet) 并强制\n  转型为 ((Pet) a).play() 。\n\n  interface Pet {\n      String play();\n  }\n\n  class Animal {\n      protected int legs;\n\n      protected Animal(int legs) {\n          this.legs = legs;\n      }\n\n      protected String walk() {\n          return \"这个动物用\" + legs + \"条腿走路\";\n      }\n\n    public int getLegs() {\n        return legs;\n    }\n}\n\nclass Cat extends Animal implements Pet {\n    private String name;\n\n    public Cat(int legs, String name) {\n        super(legs);\n        this.name = name;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    @Override\n    public String play() {\n        return name + \"爱好抓老鼠\";\n    }\n}\n\nclass Fish extends Animal implements Pet {\n    private String name;\n\n    public Fish(int legs, String name) {\n        super(legs);\n        this.name = name;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    @Override\n    public String play() {\n        return name + \"爱好游泳\";\n    }\n}\n\npublic class TestAnimal {\n    public static void main(String[] args) {\n        Animal[] animals = new Animal[2];\n\n          animals[0] = new Cat(4, \"豆豆\");\n          animals[1] = new Fish(0, \"蓝宝石\");\n\n          for (int i = 0; i < animals.length; i++) {\n              System.out.println(animals[i].walk());\n              if (animals[i] instanceof Pet) {\n                  System.out.println(((Pet) animals[i]).play());\n              }\n          }\n      }\n  }",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2017-2020.html#c4-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-5-1",
    "source": "历年题库 编程题 3.5 2018    年试卷编程题（3 题）",
    "number": "1",
    "kind": "编程题",
    "question": "题目： 设计一个 Person 类（非主类），仅有两个域 name 和 age 且是非静态和\n私有的（分别为 String 和 int 类型），仅有一个构造器，仅有一个方法且是对\nObject 类中 toString 方法的改写，以一个字符串形式返回这两个非静态域的取\n值。再设计一个 Student 类（非主类），是 Person 类的子类，其中仅定义一个\n构造器，仅定义一个域 dept 且是非静态和私有的（String 类型），仅定义一个\n方法且是对 Object 类中 toString 方法的改写，以一个字符串形式返回所有非\n静态域的取值。最后设计一个 Test 类，仅有一个成员即 main 方法，其中创建一\n个 name 、age 取值分别为 LiPing 和 18 的 Person 对象并输出，再创建一个\nname 、age 、dept 取值分别为 Mary 、20 、Computer 的 Student 对象并输\n\n出。",
    "answer": "",
    "explanation": "解析：\n\n  核心考点： Person 的 name 和 age 是 private 且不提供 getter，因此\n    Student 重写 toString() 时不能直接访问 name 和 age ，必须通过\n    super.toString() 获取父类的字符串表示，再拼接 dept ！\n\n  易错点： 重写 Object.toString() 必须写 public String toString() ，漏\n  写 public 会因缩小访问权限而编译报错。\n\n  class Person {\n      private String name;\n      private int age;\n\n      public Person(String name, int age) {\n\n          this.name = name;\n          this.age = age;\n      }\n\n      @Override\n      public String toString() {\n          return \"name=\" + name + \", age=\" + age;\n      }\n  }\n\n  class Student extends Person {\n      private String dept;\n\n      public Student(String name, int age, String dept) {\n          super(name, age);\n          this.dept = dept;\n      }\n\n      @Override\n      public String toString() {\n          return super.toString() + \", dept=\" + dept;\n      }\n  }\n\n  public class Test {\n      public static void main(String[] args) {\n          Person p = new Person(\"LiPing\", 18);\n          System.out.println(p);\n          Student s = new Student(\"Mary\", 20, \"Computer\");\n          System.out.println(s);\n      }\n  }\n\n2. Image 及其图像子类与接口 I （15 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2017-2020.html#c5-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-5-2",
    "source": "历年题库 编程题 3.5 2018    年试卷编程题（3 题）",
    "number": "2",
    "kind": "编程题",
    "question": "题目： 设计并实现一个类 Image ，这是一个基类，包括两个基本属性，分别是图\n像的宽度 width 和高度 height （都为 int 类型）。Image 类有三个子类，分别\n是二值图像类 BinaryImage 、灰度图像类 GreyImage 和彩色图像类\nColorImage ，每个类都定义了方法 int calSize() ，用来计算存储相应图像所需\n要的空间（单位 bit）。为每个类仅提供一个构造器，且带参数，利用它给各类的实\n例变量赋值。进一步的要求是，BinaryImage 、GreyImage 和 ColorImage 类都\n\n实现了接口 I ，接口 I 中对 calSize() 方法进行了声明。使 Image 类成为主\n类，在主方法中分别创建 BinaryImage 、GreyImage 和 ColorImage 类的对象\n（属性值任意），调用 calSize() 分别得到这三个图像所需要的存储空间并输出。\n（提示：像素总数为 width * height ，BinaryImage 每像素 1 bit，GreyImage\n每像素 1 字节 = 8 bit，ColorImage 每像素 3 字节 = 24 bit）。",
    "answer": "",
    "explanation": "解析：\n\n  单位换算： 题目明确要求 calSize() 返回空间单位为 bit，故二值图乘 1 ，\n  灰度图乘 8 ，彩色图乘 24 。\n\n  构造器链（见《答案订正》）： 父类 Image 仅提供带参构造器，三个子类的构\n  造器第一行必须显式写 super(width, height); ，否则编译失败。\n\n  interface I {\n      int calSize();\n  }\n\n  public class Image {\n      protected int width;\n      protected int height;\n\n      public Image(int width, int height) {\n          this.width = width;\n          this.height = height;\n      }\n\n      public static void main(String[] args) {\n          BinaryImage bi = new BinaryImage(100, 200);\n          GreyImage gi = new GreyImage(100, 200);\n          ColorImage ci = new ColorImage(100, 200);\n\n          System.out.println(\"BinaryImage 存储空间：\" + bi.calSize()\n  + \" bit\");\n          System.out.println(\"GreyImage 存储空间：\" + gi.calSize() +\n  \" bit\");\n          System.out.println(\"ColorImage 存储空间：\" + ci.calSize() +\n  \" bit\");\n      }\n  }\n\n  class BinaryImage extends Image implements I {\n      public BinaryImage(int width, int height) {\n          super(width, height);\n\n      }\n\n      @Override\n      public int calSize() {\n          return width * height;\n      }\n  }\n\n  class GreyImage extends Image implements I {\n      public GreyImage(int width, int height) {\n          super(width, height);\n      }\n\n      @Override\n      public int calSize() {\n          return width * height * 8;\n      }\n  }\n\n  class ColorImage extends Image implements I {\n      public ColorImage(int width, int height) {\n          super(width, height);\n      }\n\n      @Override\n      public int calSize() {\n          return width * height * 24;\n      }\n  }\n\n3.   UML          2 利用   类图表达第 题的设计（10 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2017-2020.html#c5-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。",
    "dispute": "原资料实现将 calSize() 放在子类中；题干“每个类都有”也可能要求基类声明该方法。详解保留原设计并讨论更严格的抽象基类方案。"
  },
  {
    "id": "exam-code-5-3",
    "source": "历年题库 编程题 3.5 2018    年试卷编程题（3 题）",
    "number": "3",
    "kind": "编程题",
    "question": "题目： 利用 UML 类图表达第 2 题的设计。\n\n【本题引用的上一题题干】\n题目： 设计并实现一个类 Image ，这是一个基类，包括两个基本属性，分别是图\n像的宽度 width 和高度 height （都为 int 类型）。Image 类有三个子类，分别\n是二值图像类 BinaryImage 、灰度图像类 GreyImage 和彩色图像类\nColorImage ，每个类都定义了方法 int calSize() ，用来计算存储相应图像所需\n要的空间（单位 bit）。为每个类仅提供一个构造器，且带参数，利用它给各类的实\n例变量赋值。进一步的要求是，BinaryImage 、GreyImage 和 ColorImage 类都\n\n实现了接口 I ，接口 I 中对 calSize() 方法进行了声明。使 Image 类成为主\n类，在主方法中分别创建 BinaryImage 、GreyImage 和 ColorImage 类的对象\n（属性值任意），调用 calSize() 分别得到这三个图像所需要的存储空间并输出。\n（提示：像素总数为 width * height ，BinaryImage 每像素 1 bit，GreyImage\n每像素 1 字节 = 8 bit，ColorImage 每像素 3 字节 = 24 bit）。",
    "answer": "",
    "explanation": "解析：\n\n  继承关系使用实线空心三角箭头（--|> )，实现接口使用虚线空心三角箭头\n  （..|> ）；静态方法（如 main ）在手绘 UML 中需加下划线（Mermaid 中以\n    $ 后缀标识）。\n\n                                                       Image\n                                                  «interface»\n                                                                        I                 #width: int\n                                                                      #height: int\n\n                                            +calSize() : int          +Image(width: int, height: int)\n                                                                +main(args: String[]) : void\n\n          BinaryImage                      GreyImage                       ColorImage\n\n   +BinaryImage(width: int, height: int)           +GreyImage(width: int, height: int)           +ColorImage(width: int, height: int)\n   +calSize() : int                                 +calSize() : int                               +calSize() : int",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2017-2020.html#c5-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-6-1",
    "source": "历年题库 编程题 3.6 2020    年试卷编程题（4 题）",
    "number": "1",
    "kind": "编程题",
    "question": "题目：编写一个函数，当参数 n 为偶数时，返回 1/2 + 1/4 + ⋯ + 1/n 的结果；当参数 n 为奇数时，返回 1/1 + 1/3 + ⋯ + 1/n 的结果。\n\n公式按原 PDF 页面恢复。",
    "answer": "",
    "explanation": "解析：\n\n  核心思路： 无论 n 是奇数还是偶数，步长均为 2，只需确定起点：int start\n    = (n % 2 == 0) ? 2 : 1; ，然后 for (int i = start; i <= n; i +=\n    2) 累加 1.0 / i 。\n\n  易错点： 必须写 1.0 / i （浮点除法），切勿写成 1 / i （整数除法当 i >\n    1 时恒为 0 ）。\n\n  public class SeriesSum {\n      public static double calcSum(int n) {\n          double sum = 0.0;\n          int start = (n % 2 == 0) ? 2 : 1;\n          for (int i = start; i <= n; i += 2) {\n              sum += 1.0 / i;\n          }\n          return sum;\n      }\n\n      public static void main(String[] args) {\n         System.out.println(\"n=6（偶数）：\" + calcSum(6));\n         System.out.println(\"n=5（奇数）：\" + calcSum(5));\n\n      }\n  }\n\n2. Point 类与 TestPoint 主类（10 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2017-2020.html#c6-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。",
    "image": "slides/exam-page-91.jpg",
    "imageInitiallyHidden": true
  },
  {
    "id": "exam-code-6-2",
    "source": "历年题库 编程题 3.6 2020    年试卷编程题（4 题）",
    "number": "2",
    "kind": "编程题",
    "question": "题目： 定义一个名为 Point 的类，该类中有 2 个表示坐标的私有浮点数变量，分\n别为 x 和 y ；该类中有一个构造器，含有两个形参用于初始化点中的 x 坐标和\ny 坐标。定义一个方法求任意两点之间的距离。重写 Object 类中的 toString\n方法，可以得到点的坐标信息。建立一个测试类 TestPoint ，含有一个主函数，\n在此主函数中创建两个点，输出这两个点的信息，并计算这两个点的距离。",
    "answer": "",
    "explanation": "解析：\n\n  距离方法既可写成实例方法 double distance(Point other) ，也可写成静态\n  方法 static double distance(Point p1, Point p2) ，实例方法更符合面\n\n  向对象风格。\n\n  重写 toString() 必须声明为 public String toString() 。\n\n  class Point {\n      private double x;\n      private double y;\n\n      public Point(double x, double y) {\n          this.x = x;\n          this.y = y;\n      }\n\n      public double distance(Point other) {\n          double dx = this.x - other.x;\n          double dy = this.y - other.y;\n          return Math.sqrt(dx * dx + dy * dy);\n      }\n\n      @Override\n      public String toString() {\n          return \"(\" + x + \", \" + y + \")\";\n      }\n  }\n\n  public class TestPoint {\n      public static void main(String[] args) {\n\n          Point p1 = new Point(1.0, 2.0);\n          Point p2 = new Point(4.0, 6.0);\n         System.out.println(\"点 p1：\" + p1);\n         System.out.println(\"点 p2：\" + p2);\n         System.out.println(\"两点距离：\" + p1.distance(p2));\n      }\n  }\n\n3. 抽象类 Shape 与子类 Rect 、Circle 、Square （10 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2017-2020.html#c6-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-6-3",
    "source": "历年题库 编程题 3.6 2020    年试卷编程题（4 题）",
    "number": "3",
    "kind": "编程题",
    "question": "题目： 设计一个形状抽象类 Shape ，含有求周长和求面积两个抽象方法。形状类\n的子类：Rect （矩形）、Circle （圆形）。Rect 类的子类：Square （正方形）。\n\n不同的子类有不同的计算周长和面积的方法。\n(1) 用类图表示以上内容；(2) 将以上内容用代码实现。",
    "answer": "",
    "explanation": "解析：\n\n  继承层次为 Shape → Rect → Square 和 Shape → Circle 。\n\n    Square 作为 Rect 的子类，其构造器只需传入边长 side 并调用\n    super(side, side) 即可直接复用 Rect 的周长与面积计算（也可根据需要\n\n  重写）。\n\n(1) UML 类图：\n\n                                       «abstract»\n                          Shape\n\n                             +getPerimeter() : double\n                            +getArea() : double\n\n              Rect\n                                                   Circle\n\n   #width: double\n                                                       -radius: double\n   #height: double\n                                                     +Circle(radius: double)\n   +Rect(width: double, height: double)\n                                                 +getPerimeter() : double\n   +getPerimeter() : double\n                                                +getArea() : double\n   +getArea() : double\n\n            Square\n\n          +Square(side: double)\n\n(2) Java 实现代码：\n\n  abstract class Shape {\n      public abstract double getPerimeter();\n      public abstract double getArea();\n  }\n\n  class Rect extends Shape {\n      protected double width;\n      protected double height;\n\n      public Rect(double width, double height) {\n          this.width = width;\n          this.height = height;\n      }\n\n      @Override\n      public double getPerimeter() {\n          return 2 * (width + height);\n      }\n\n      @Override\n\n    public double getArea() {\n        return width * height;\n    }\n}\n\nclass Square extends Rect {\n    public Square(double side) {\n        super(side, side);\n    }\n}\n\nclass Circle extends Shape {\n    private double radius;\n\n    public Circle(double radius) {\n        this.radius = radius;\n    }\n\n    @Override\n    public double getPerimeter() {\n        return 2 * Math.PI * radius;\n    }\n\n    @Override\n    public double getArea() {\n        return Math.PI * radius * radius;\n    }\n}\n\npublic class TestShape {\n    public static void main(String[] args) {\n        Shape[] shapes = {\n            new Rect(4, 6),\n            new Square(5),\n            new Circle(3)\n        };\n        for (Shape s : shapes) {\n            System.out.println(s.getClass().getSimpleName()\n                    + \" -> 周长：\" + s.getPerimeter() + \"，面积：\" +\ns.getArea());\n        }\n    }\n}\n\n4. 可飞行接口 Flyable 与 Bird 、Insect 类（10 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2017-2020.html#c6-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-6-4",
    "source": "历年题库 编程题 3.6 2020    年试卷编程题（4 题）",
    "number": "4",
    "kind": "编程题",
    "question": "题目： 设计一个可飞行的接口 Flyable ，含有一个方法 fly() 。鸟类（Bird ）\n和昆虫（Insect ）都具有飞行的功能，写程序实现该功能，并编写测试类测试各\n方法。",
    "answer": "",
    "explanation": "解析：\n\n  接口定义行为契约 void fly(); ，Bird 与 Insect 分别 implements\n    Flyable 并实现 public void fly() ，在测试类中利用接口引用演示多态调\n\n  用。\n\n  interface Flyable {\n      void fly();\n  }\n\n  class Bird implements Flyable {\n      @Override\n      public void fly() {\n        System.out.println(\"鸟儿展开羽毛翅膀在天空飞翔。\");\n      }\n  }\n\n  class Insect implements Flyable {\n      @Override\n      public void fly() {\n        System.out.println(\"昆虫快速扇动薄膜翅膀在空中飞行。\");\n      }\n  }\n\n  public class TestFlyable {\n      public static void main(String[] args) {\n          Flyable f1 = new Bird();\n          Flyable f2 = new Insect();\n          f1.fly();\n          f2.fly();\n      }\n  }",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2017-2020.html#c6-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-7-1",
    "source": "历年题库 编程题 3.7 2021    年试卷编程题（3 题）",
    "number": "1",
    "kind": "编程题",
    "question": "题目： 设计并实现一个 Computer 类，代表 PC 机，包括如下属性：CPU 型号\n（字符串类型）、硬盘的容量（整型，单位为“T”）、内存的大小（整型，单位为\n“G”）、显卡型号（字符串类型）和显示器的尺寸（单精度浮点型，单位为“英寸”）。\n仅提供一个构造器，且带参数，利用它可以给新创建对象的实例变量赋值；对这些\n属性进行封装，并提供必要的访问方法；该类中有一个名为 upgrade 的方法，用\n来对硬件进行升级。另外编写一个主类，在主方法中创建一个 PC 机对象，使其各\n属性为：CPU（i3-10105 ），硬盘（1T ），内存（8G ），显卡（RTX-2080 ），显\n示器（23.8 英寸）；然后使其升级为 CPU（i5-10400 ），硬盘（2T ），内存\n（16G ），显卡（RTX-3080 ），显示器（27 英寸）；最后输出升级后的 PC 机硬件\n配置信息。",
    "answer": "",
    "explanation": "解析：\n\n  易错点： 显示器尺寸 23.8f 必须带 f 后缀（默认 23.8 是 double ）；\n    upgrade 方法接收 5 个参数更新全部私有域；同时重写 toString() 或提供\n    print() 输出带单位的配置信息。\n\n  class Computer {\n      private String cpu;\n      private int hardDisk;\n      private int memory;\n      private String gpu;\n      private float screenSize;\n\n      public Computer(String cpu, int hardDisk, int memory, String\n  gpu, float screenSize) {\n          this.cpu = cpu;\n          this.hardDisk = hardDisk;\n          this.memory = memory;\n          this.gpu = gpu;\n          this.screenSize = screenSize;\n      }\n\n      public String getCpu() { return cpu; }\n      public void setCpu(String cpu) { this.cpu = cpu; }\n\n      public int getHardDisk() { return hardDisk; }\n      public void setHardDisk(int hardDisk) { this.hardDisk =\n  hardDisk; }\n\n      public int getMemory() { return memory; }\n      public void setMemory(int memory) { this.memory = memory; }\n\n      public String getGpu() { return gpu; }\n      public void setGpu(String gpu) { this.gpu = gpu; }\n\n      public float getScreenSize() { return screenSize; }\n      public void setScreenSize(float screenSize) { this.screenSize\n  = screenSize; }\n\n      public void upgrade(String cpu, int hardDisk, int memory,\n  String gpu, float screenSize) {\n          this.cpu = cpu;\n          this.hardDisk = hardDisk;\n          this.memory = memory;\n          this.gpu = gpu;\n          this.screenSize = screenSize;\n      }\n\n      public void printConfig() {\n         System.out.println(\"CPU：\" + cpu + \"，硬盘：\" + hardDisk +\n \"T，内存：\"\n                  + memory + \"G，显卡：\" + gpu + \"，显示器：\" +\n  screenSize + \"英寸\");\n      }\n  }\n\n  public class TestComputer {\n      public static void main(String[] args) {\n          Computer pc = new Computer(\"i3-10105\", 1, 8, \"RTX-2080\",\n  23.8f);\n          pc.upgrade(\"i5-10400\", 2, 16, \"RTX-3080\", 27.0f);\n          pc.printConfig();\n      }\n  }\n\n2. Image 及其子类（含 calSize() 与 isSquare() ）（15 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c7-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-7-2",
    "source": "历年题库 编程题 3.7 2021    年试卷编程题（3 题）",
    "number": "2",
    "kind": "编程题",
    "question": "题目： 设计并实现一个类 Image （基类，含 int width, height ），有三个子类\nBinaryImage 、GreyImage 、ColorImage ，每个类都实现了接口 I （声明了\nint calSize() 与 boolean isSquare() ，前者计算所需存储空间 bit 数，后者\n\n判定图像是否为方形即 width == height ）。为每个类仅提供一个带参构造器；使\nImage 成为主类，在主方法中分别创建三个子类的对象并输出各自存储空间和是否\n为方形。（像素空间：二值图 1 bit/像素，灰度图 1 字节/像素，彩色图 3 字节/像\n素）。",
    "answer": "",
    "explanation": "解析：\n\n  本题在 2018 年第 2 题基础上增加了 boolean isSquare() 方法。同样务必注\n  意子类构造器调用 super(width, height) 以及灰度/彩色图换算成 bit（分别\n  乘 8 和 24）。\n\n  interface I {\n      int calSize();\n      boolean isSquare();\n  }\n\n  public class Image {\n      protected int width;\n      protected int height;\n\n      public Image(int width, int height) {\n          this.width = width;\n          this.height = height;\n      }\n\n      public static void main(String[] args) {\n          BinaryImage bi = new BinaryImage(100, 100);\n          GreyImage gi = new GreyImage(100, 200);\n          ColorImage ci = new ColorImage(50, 50);\n\n          System.out.println(\"BinaryImage: size=\" + bi.calSize() +\n  \" bit, isSquare=\" + bi.isSquare());\n          System.out.println(\"GreyImage: size=\" + gi.calSize() + \"\n  bit, isSquare=\" + gi.isSquare());\n          System.out.println(\"ColorImage: size=\" + ci.calSize() + \"\n  bit, isSquare=\" + ci.isSquare());\n      }\n  }\n\n  class BinaryImage extends Image implements I {\n      public BinaryImage(int width, int height) { super(width,\n  height); }\n      @Override public int calSize() { return width * height; }\n\n      @Override public boolean isSquare() { return width == height;\n  }\n  }\n\n  class GreyImage extends Image implements I {\n      public GreyImage(int width, int height) { super(width,\n  height); }\n      @Override public int calSize() { return width * height * 8; }\n      @Override public boolean isSquare() { return width == height;\n  }\n  }\n\n  class ColorImage extends Image implements I {\n      public ColorImage(int width, int height) { super(width,\n  height); }\n      @Override public int calSize() { return width * height * 24;\n  }\n      @Override public boolean isSquare() { return width == height;\n  }\n  }\n\n3.   UML          2 利用   类图表达第 题的设计（10 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c7-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-7-3",
    "source": "历年题库 编程题 3.7 2021    年试卷编程题（3 题）",
    "number": "3",
    "kind": "编程题",
    "question": "题目： 利用 UML 类图表达第 2 题的设计。\n\n【本题引用的上一题题干】\n题目： 设计并实现一个类 Image （基类，含 int width, height ），有三个子类\nBinaryImage 、GreyImage 、ColorImage ，每个类都实现了接口 I （声明了\nint calSize() 与 boolean isSquare() ，前者计算所需存储空间 bit 数，后者\n\n判定图像是否为方形即 width == height ）。为每个类仅提供一个带参构造器；使\nImage 成为主类，在主方法中分别创建三个子类的对象并输出各自存储空间和是否\n为方形。（像素空间：二值图 1 bit/像素，灰度图 1 字节/像素，彩色图 3 字节/像\n素）。",
    "answer": "",
    "explanation": "Image\n                                                «interface»\n                                                                      I                     #width: int\n                                                                       #height: int\n                                       +calSize() : int\n                                                                 +Image(width: int, height: int)\n                                     +isSquare() : boolean\n                                                                  +main(args: String[]) : void\n\n          BinaryImage                      GreyImage                       ColorImage\n\n   +BinaryImage(width: int, height: int)           +GreyImage(width: int, height: int)           +ColorImage(width: int, height: int)\n   +calSize() : int                                 +calSize() : int                               +calSize() : int\n   +isSquare() : boolean                        +isSquare() : boolean                       +isSquare() : boolean",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c7-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-8-1",
    "source": "历年题库 编程题 3.8 2022   11  A    年 月 卷编程题（3 题）",
    "number": "1",
    "kind": "编程题",
    "question": "题目： 编写一个 Teacher 类，该类有 4 个私有属性，分别为 name 、age 、\neducation 、position ，除 age 为 int 外其余均为 String ，定义带 4 个参数\n的构造器及 getXXX / setXXX 访问方法；提供公有方法 introduction() 返回“大\n家好！我是 XXX，我今年 XXX 岁，学历 XXX，目前职位是 XXX”；另编写主类\nTeacherTest ，在 main 中创建对象并输出 introduction() 的返回值。",
    "answer": "",
    "explanation": "解析： 与 2017 年试卷程序设计第 2 题完全相同，完整代码请参见 3.4 2017 年试\n卷第 2 题。\n\n2. 宠物系统（Pet 抽象类、三接口、Dog 、Penguin 与 Test ）\n（20 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c8-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-8-2",
    "source": "历年题库 编程题 3.8 2022   11  A    年 月 卷编程题（3 题）",
    "number": "2",
    "kind": "编程题",
    "question": "题目：\n\n  定义 Eatable 接口，定义 eat() 方法（无返回值无参数），表示吃饭功能。\n\n  定义 FlyingDiscCatchable 接口，定义 catchingFlyDisc() 方法（无返回\n  值无参数），表示接飞盘功能。\n\n  定义 Swimmable 接口，定义 swim() 方法（无返回值无参数），表示游泳功\n  能。\n\n  定义抽象类 Pet ，属性包括宠物名称 name （String ）、健康值 health\n  （int ，初始值为 100）、与主人亲密度 love （int ，初始值为 0），访问控\n  制均为 protected 。提供一个带 1 个参数的构造器（初始化 name ），以及抽\n  象方法 print() （无返回值无参数）。\n\n  定义狗类 Dog ，继承 Pet ，实现 Eatable 、FlyingDiscCatchable 接口。\n  添加私有属性品种 strain （String ），定义合理带参构造器。eat() 使健康\n  值加 3 并输出“狗狗 XXX 吃饱啦！健康值增加 3。”；catchingFlyDisc() 使健\n  康值减 5、亲密度加 10 并输出“狗狗 XXX 正在接飞盘。”；print() 输出“我的\n  名字叫 XXX、品种是 XXX、健康值是 XXX、和主人的亲密程度是 XXX。”。\n\n  定义企鹅类 Penguin ，继承 Pet ，实现 Eatable 、Swimmable 接口。添加\n  私有属性性别 sex （String ），定义合理带参构造器。eat() 使健康值加 5\n  并输出“企鹅 XXX 吃饱啦！健康值增加 5。”；swim() 使健康值减 5、亲密度加\n   5 并输出“企鹅 XXX 正在游泳。”；print() 输出“我的名字叫 XXX、性别是\n  XXX、健康值是 XXX、和主人的亲密程度是 XXX”。\n  在主类 Test 的 main 方法中，创建类型为 Pet 、长度为 2 的数组，第 1 个\n  元素引用名为“欧欧”、品种是“雪纳瑞”的狗，第 2 个元素引用名为“楠楠”、性别\n  是“Q 妹”的企鹅。用 for 循环遍历该数组，依次调用 print() 、eat() 、\n    catchingFlyDisc() 或 swim() 方法。",
    "answer": "",
    "explanation": "解析：\n\n  核心考点： 抽象类继承 + 多接口实现 + instanceof 运行时类型判定与向下转\n  型。\n\n  遍历 Pet[] 时，print() 可直接通过 Pet 引用多态调用；eat() 需转型为\n    Eatable ；catchingFlyDisc() 和 swim() 分别通过 instanceof\n    FlyingDiscCatchable 与 instanceof Swimmable 判断后调用。\n\n  interface Eatable {\n      void eat();\n  }\n\n  interface FlyingDiscCatchable {\n      void catchingFlyDisc();\n  }\n\n  interface Swimmable {\n      void swim();\n  }\n\n  abstract class Pet {\n      protected String name;\n      protected int health = 100;\n      protected int love = 0;\n\n      public Pet(String name) {\n          this.name = name;\n      }\n\n      public abstract void print();\n  }\n\n  class Dog extends Pet implements Eatable, FlyingDiscCatchable {\n      private String strain;\n\n      public Dog(String name, String strain) {\n          super(name);\n          this.strain = strain;\n      }\n\n      @Override\n      public void eat() {\n          health += 3;\n\n        System.out.println(\"狗狗\" + name + \"吃饱啦！健康值增加3。\");\n    }\n\n    @Override\n    public void catchingFlyDisc() {\n        health -= 5;\n        love += 10;\n        System.out.println(\"狗狗\" + name + \"正在接飞盘。\");\n    }\n\n    @Override\n    public void print() {\n       System.out.println(\"我的名字叫\" + name + \"、品种是\" + strain\n                + \"、健康值是\" + health + \"、和主人的亲密程度是\" +\nlove + \"。\");\n    }\n}\n\nclass Penguin extends Pet implements Eatable, Swimmable {\n    private String sex;\n\n    public Penguin(String name, String sex) {\n        super(name);\n        this.sex = sex;\n    }\n\n    @Override\n    public void eat() {\n        health += 5;\n        System.out.println(\"企鹅\" + name + \"吃饱啦！健康值增加5。\");\n    }\n\n    @Override\n    public void swim() {\n        health -= 5;\n        love += 5;\n        System.out.println(\"企鹅\" + name + \"正在游泳。\");\n    }\n\n    @Override\n    public void print() {\n       System.out.println(\"我的名字叫\" + name + \"、性别是\" + sex\n                + \"、健康值是\" + health + \"、和主人的亲密程度是\" +\nlove);\n\n      }\n  }\n\n  public class Test {\n      public static void main(String[] args) {\n          Pet[] pets = new Pet[2];\n          pets[0] = new Dog(\"欧欧\", \"雪纳瑞\");\n          pets[1] = new Penguin(\"楠楠\", \"Q妹\");\n\n          for (Pet p : pets) {\n              p.print();\n              if (p instanceof Eatable) {\n                  ((Eatable) p).eat();\n              }\n              if (p instanceof FlyingDiscCatchable) {\n                  ((FlyingDiscCatchable) p).catchingFlyDisc();\n              }\n              if (p instanceof Swimmable) {\n                  ((Swimmable) p).swim();\n              }\n          }\n      }\n  }\n\n3.       2   UML 画出第 题的   类图（8 分）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c8-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-8-3",
    "source": "历年题库 编程题 3.8 2022   11  A    年 月 卷编程题（3 题）",
    "number": "3",
    "kind": "编程题",
    "question": "题目： 画出第 2 题的 UML 类图。\n\n【本题引用的上一题题干】\n题目：\n\n  定义 Eatable 接口，定义 eat() 方法（无返回值无参数），表示吃饭功能。\n\n  定义 FlyingDiscCatchable 接口，定义 catchingFlyDisc() 方法（无返回\n  值无参数），表示接飞盘功能。\n\n  定义 Swimmable 接口，定义 swim() 方法（无返回值无参数），表示游泳功\n  能。\n\n  定义抽象类 Pet ，属性包括宠物名称 name （String ）、健康值 health\n  （int ，初始值为 100）、与主人亲密度 love （int ，初始值为 0），访问控\n  制均为 protected 。提供一个带 1 个参数的构造器（初始化 name ），以及抽\n  象方法 print() （无返回值无参数）。\n\n  定义狗类 Dog ，继承 Pet ，实现 Eatable 、FlyingDiscCatchable 接口。\n  添加私有属性品种 strain （String ），定义合理带参构造器。eat() 使健康\n  值加 3 并输出“狗狗 XXX 吃饱啦！健康值增加 3。”；catchingFlyDisc() 使健\n  康值减 5、亲密度加 10 并输出“狗狗 XXX 正在接飞盘。”；print() 输出“我的\n  名字叫 XXX、品种是 XXX、健康值是 XXX、和主人的亲密程度是 XXX。”。\n\n  定义企鹅类 Penguin ，继承 Pet ，实现 Eatable 、Swimmable 接口。添加\n  私有属性性别 sex （String ），定义合理带参构造器。eat() 使健康值加 5\n  并输出“企鹅 XXX 吃饱啦！健康值增加 5。”；swim() 使健康值减 5、亲密度加\n   5 并输出“企鹅 XXX 正在游泳。”；print() 输出“我的名字叫 XXX、性别是\n  XXX、健康值是 XXX、和主人的亲密程度是 XXX”。\n  在主类 Test 的 main 方法中，创建类型为 Pet 、长度为 2 的数组，第 1 个\n  元素引用名为“欧欧”、品种是“雪纳瑞”的狗，第 2 个元素引用名为“楠楠”、性别\n  是“Q 妹”的企鹅。用 for 循环遍历该数组，依次调用 print() 、eat() 、\n    catchingFlyDisc() 或 swim() 方法。",
    "answer": "",
    "explanation": "Test\n\n                                +main(args: String[]) : void\n\n                                             «abstract»\n                                   Pet\n            «interface»                                                                        «interface»              «interface»\n                               #name: String   FlyingDiscCatchable                                               Eatable        Swimmable\n                                       #health: int\n                                       #love: int\n   +catchingFlyDisc() : void                                                             +eat() : void          +swim() : void\n                                  +Pet(name: String)\n                                            +print() : void\n\n                            Dog                           Penguin\n\n                                     -strain: String                                 -sex: String\n\n                         +Dog(name: String, strain: String)          +Penguin(name: String, sex: String)\n                                +eat() : void                                  +eat() : void\n                               +catchingFlyDisc() : void                  +swim() : void\n                                   +print() : void                                    +print() : void",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c8-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-9-1",
    "source": "历年题库 编程题 3.9  课件课后编程作业（13 题）",
    "number": "1",
    "kind": "编程题",
    "question": "题目： 编程输出以下信息，并添加必要注释：\n\n  **************************\n 欢迎进入Java编程世界\n  **************************",
    "answer": "",
    "explanation": "解析： 考查 Java 基本程序结构、单行/多行注释与 System.out.println 。\n\n  /** 第3章作业：控制台欢迎信息输出 */\n  public class WelcomeJava {\n      public static void main(String[] args) {\n          // 输出装饰边框与欢迎语\n          System.out.println(\"**************************\");\n\n        System.out.println(\"欢迎进入Java编程世界\");\n          System.out.println(\"**************************\");\n      }\n  }\n\n2.           MP3         4 变量存储并输出  信息（第 章作业 1）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c9-q1",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-9-2",
    "source": "历年题库 编程题 3.9  课件课后编程作业（13 题）",
    "number": "2",
    "kind": "编程题",
    "question": "题目： 使用变量存储以下 MP3 信息并打印输出：品牌（brand ）：爱国者 F928，\n重量（weight ）：12.4，电池类型（type ）：内置锂电池，价格（price ）：\n499。",
    "answer": "",
    "explanation": "解析： 合理选择数据类型：String 存文本、double 存小数、int 存整数。\n\n  public class Mp3Info {\n      public static void main(String[] args) {\n          String brand = \"爱国者F928\";\n          double weight = 12.4;\n          String type = \"内置锂电池\";\n          int price = 499;\n         System.out.println(\"品牌：\" + brand + \"\\n重量：\" + weight +\n \"\\n电池类型：\" + type + \"\\n价格：\" + price);\n      }\n  }\n\n3. 89                      4  小时换算为天与小时（第 章作业 2）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c9-q2",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-9-3",
    "source": "历年题库 编程题 3.9  课件课后编程作业（13 题）",
    "number": "3",
    "kind": "编程题",
    "question": "题目： 编程将 89 小时转换成多少天加多少小时，并输出：“89小时：3天零17小\n时”。",
    "answer": "",
    "explanation": "解析： 利用整数除法 / 求天数，取模 % 求剩余小时数。\n\n  public class HoursConvert {\n      public static void main(String[] args) {\n          int totalHours = 89;\n          int days = totalHours / 24;\n          int hours = totalHours % 24;\n          System.out.println(totalHours + \"小时：\" + days + \"天零\" +\n  hours + \"小时\");\n      }\n  }\n\n4.                      4 华氏温度转摄氏温度（第 章作业 3）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c9-q3",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-9-4",
    "source": "历年题库 编程题 3.9  课件课后编程作业（13 题）",
    "number": "4",
    "kind": "编程题",
    "question": "题目： 编程将华氏温度 80 度转换成摄氏温度并输出（公式 c = 5 / 9.0 * (f -\n32) ）。",
    "answer": "",
    "explanation": "解析： 注意使用 9.0 保证浮点除法，避免 5 / 9 整数除法得 0 。\n\n  public class TempConvert {\n      public static void main(String[] args) {\n          double f = 80.0;\n          double c = 5 / 9.0 * (f - 32);\n        System.out.println(\"以华氏为单位的温度是: \" + f);\n        System.out.println(\"以摄氏为单位的温度是: \" + c);\n      }\n  }\n\n5.            5 幸运抽奖（第 章课堂练习）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c9-q4",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-9-5",
    "source": "历年题库 编程题 3.9  课件课后编程作业（13 题）",
    "number": "5",
    "kind": "编程题",
    "question": "题目： 抽奖规则：4 位会员号的百位数字等于系统产生的 [0, 10) 随机整数即为\n幸运会员。",
    "answer": "",
    "explanation": "解析： 百位数字提取公式为 (cardNo / 100) % 10 ，随机数生成为 (int)\n(Math.random() * 10) 。\n\n  import java.util. Scanner;\n\n  public class LuckyDraw {\n      public static void main(String[] args) {\n          Scanner sc = new Scanner(System.in);\n        System.out.print(\"请输入4位会员号：\");\n          int cardNo = sc.nextInt();\n          int hundreds = (cardNo / 100) % 10;\n          int lucky = (int) (Math.random() * 10);\n        System.out.println(\"幸运数字为：\" + lucky);\n          if (hundreds == lucky) {\n              System.out.println(cardNo + \"号客户是幸运客户！\");\n          } else {\n              System.out.println(cardNo + \"号客户，谢谢您的支持！\");\n          }\n      }\n  }\n\n6.            1000         5 整除或和大于  判断（第 章作业 1）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c9-q5",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-9-6",
    "source": "历年题库 编程题 3.9  课件课后编程作业（13 题）",
    "number": "6",
    "kind": "编程题",
    "question": "题目： 要求用户输入两个数 a 、b ，如果 a 能被 b 整除或 a + b > 1000 ，则\n输出 a ，否则输出 b 。",
    "answer": "",
    "explanation": "解析： 注意判断 b != 0 && a % b == 0 防止除零异常，利用短路或 || 组合条\n件。\n\n  import java.util. Scanner;\n\n  public class CompareAB {\n      public static void main(String[] args) {\n          Scanner sc = new Scanner(System.in);\n          int a = sc.nextInt();\n          int b = sc.nextInt();\n          if ((b != 0 && a % b == 0) || (a + b > 1000)) {\n              System.out.println(a);\n          } else {\n              System.out.println(b);\n          }\n      }\n  }\n\n                     57. switch 快捷拨号（第            章作业 2）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c9-q6",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-9-7",
    "source": "历年题库 编程题 3.9  课件课后编程作业（13 题）",
    "number": "7",
    "kind": "编程题",
    "question": "题目： 用户输入 1 至 4 之间的一个整数：输入 1 显示“按1：拨爸爸的号”，2 拨妈\n妈，3 拨爷爷，4 拨奶奶，用 switch 实现。",
    "answer": "",
    "explanation": "解析： 每个 case 后务必加 break; 防止分支穿透，并用 default 处理非法输\n入。\n\n  import java.util. Scanner;\n\n  public class SpeedDial {\n      public static void main(String[] args) {\n          Scanner sc = new Scanner(System.in);\n          int n = sc.nextInt();\n          switch (n) {\n              case 1: System.out.println(\"按1：拨爸爸的号\"); break;\n              case 2: System.out.println(\"按2：拨妈妈的号\"); break;\n              case 3: System.out.println(\"按3：拨爷爷的号\"); break;\n\n              case 4: System.out.println(\"按4：拨奶奶的号\"); break;\n              default: System.out.println(\"输入无效，请输入1~4之间的整\n 数。\");\n          }\n      }\n  }\n\n8. 1~100          3                5    之间不能被 整除的数之和（第 章作业 3）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c9-q7",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-9-8",
    "source": "历年题库 编程题 3.9  课件课后编程作业（13 题）",
    "number": "8",
    "kind": "编程题",
    "question": "题目： 求 1~100 之间不能被 3 整除的数之和（使用 for 循环结构）。",
    "answer": "",
    "explanation": "解析： 遍历 1 到 100 ，判断 i % 3 != 0 累加即可（结果为 3367 ）。\n\n  public class SumNotDivBy3 {\n      public static void main(String[] args) {\n          int sum = 0;\n          for (int i = 1; i <= 100; i++) {\n              if (i % 3 != 0) {\n                  sum += i;\n              }\n          }\n        System.out.println(\"1~100不能被3整除的数之和：\" + sum);\n      }\n  }\n\n                 10                                     59. while 循环输出          项斐波那契数列（第                    章作业 4）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c9-q8",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-9-9",
    "source": "历年题库 编程题 3.9  课件课后编程作业（13 题）",
    "number": "9",
    "kind": "编程题",
    "question": "题目： 逐行显示个数为 10 的序列，第一和第二个数都是 1，其余数分别是前 2 个\n数的和（使用 while 循环结构）。",
    "answer": "",
    "explanation": "解析： 用两个滚动变量 a = 1, b = 1 交替更新并计数至 10。\n\n  public class FibWhile {\n      public static void main(String[] args) {\n          int a = 1, b = 1, count = 1;\n          while (count <= 10) {\n              System.out.println(a);\n              int next = a + b;\n              a = b;\n              b = next;\n              count++;\n\n          }\n      }\n  }\n\n10.                                 6  教材类 Book3 与构造方法重载（第                  章作业 1）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c9-q9",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-9-10",
    "source": "历年题库 编程题 3.9  课件课后编程作业（13 题）",
    "number": "10",
    "kind": "编程题",
    "question": "题目： 编写类 Book3 代表教材：属性 title 、pageNum 、type ；方法\ndetail() 输出信息；提供两个带参构造方法：第一个固定 type = \"计算机\" ，第\n二个全部由参数给定。编写 Book3Test 测试两种初始化方式。",
    "answer": "",
    "explanation": "解析： 考查构造器重载以及使用 this(...) 复用构造逻辑。\n\n  class Book3 {\n      private String title;\n      private int pageNum;\n      private String type;\n\n      public Book3(String title, int pageNum) {\n          this(title, pageNum, \"计算机\");\n      }\n\n      public Book3(String title, int pageNum, String type) {\n          this.title = title;\n          this.pageNum = pageNum;\n          this.type = type;\n      }\n\n      public void detail() {\n         System.out.println(\"名称：\" + title + \"，页数：\" + pageNum +\n \"，种类：\" + type);\n      }\n  }\n\n  public class Book3Test {\n      public static void main(String[] args) {\n          Book3 b1 = new Book3(\"Java核心技术\", 680);\n          Book3 b2 = new Book3(\"高等数学\", 420, \"理学\");\n          b1.detail();\n          b2.detail();\n      }\n  }\n\n11.                           6  成绩计算类 ScoreCalc （第               章作业 2）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c9-q10",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-9-11",
    "source": "历年题库 编程题 3.9  课件课后编程作业（13 题）",
    "number": "11",
    "kind": "编程题",
    "question": "题目： 编写成绩计算类，包含 Java、C#、DB 三门成绩属性，提供计算/显示总成\n绩与计算/显示平均成绩的方法，并编写测试类输入测试。",
    "answer": "",
    "explanation": "解析： 将计算方法（返回值）与显示方法（调用计算方法并打印）分离，体现单一\n\n职责原则。\n\n  import java.util. Scanner;\n\n  class ScoreCalc {\n      double java;\n      double csharp;\n      double db;\n\n      public double calcTotal() { return java + csharp + db; }\n      public double calcAvg() { return calcTotal() / 3.0; }\n      public void showTotal() { System.out.println(\"总成绩：\" +\n  calcTotal()); }\n      public void showAvg() { System.out.println(\"平均成绩：\" +\n  calcAvg()); }\n  }\n\n  public class ScoreCalcTest {\n      public static void main(String[] args) {\n          Scanner sc = new Scanner(System.in);\n          ScoreCalc calc = new ScoreCalc();\n        System.out.print(\"请输入Java、C#、DB成绩：\");\n          calc.java = sc.nextDouble();\n          calc.csharp = sc.nextDouble();\n          calc.db = sc.nextDouble();\n          calc.showTotal();\n          calc.showAvg();\n      }\n  }\n\n12.                                  7  乐器多态演奏 InstrumentTest （第                   章作业）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c9-q11",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-9-12",
    "source": "历年题库 编程题 3.9  课件课后编程作业（13 题）",
    "number": "12",
    "kind": "编程题",
    "question": "题目： 乐器（Instrument ）分为钢琴（Piano ）、小提琴（Violin ），各种乐器\n的弹奏（play() ）方法各不相同。编写测试类 InstrumentTest ，编写方法\n\ntestPlay(Instrument i) 依据传入的不同乐器进行相应弹奏，并在 main 中测\n试。",
    "answer": "",
    "explanation": "解析： 典型运行时多态应用：testPlay 形参类型为父类 Instrument ，传入任意\n子类对象时自动动态分派到对应的 play() 实现。\n\n  abstract class Instrument {\n      public abstract void play();\n  }\n\n  class Piano extends Instrument {\n      @Override\n      public void play() { System.out.println(\"弹奏钢琴：叮咚叮\n  咚...\"); }\n  }\n\n  class Violin extends Instrument {\n      @Override\n      public void play() { System.out.println(\"拉响小提琴：悠扬婉\n  转...\"); }\n  }\n\n  public class InstrumentTest {\n      public static void testPlay(Instrument instrument) {\n          instrument.play();\n      }\n\n      public static void main(String[] args) {\n          testPlay(new Piano());\n          testPlay(new Violin());\n      }\n  }\n\n                        +13. PCI 接口与主板插槽模拟              异常处理练习（第 8、9 章作业）",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c9-q12",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "exam-code-9-13",
    "source": "历年题库 编程题 3.9  课件课后编程作业（13 题）",
    "number": "13",
    "kind": "编程题",
    "question": "题目（第 8 章）： ① 定义 PCI 接口，含 insert() 和 takeOut() ；② 定义\nSoundCard 和 NetworkCard 实现 PCI ；③ 定义 MainBoard 类，含\nusePCICard(PCI card) 控制插拔；④ 编写 Assembler 主类测试。\n题目（第 9 章）： 编写 ExceptionTest1 ，在 main 中使用 try-catch-\nfinally ：在 try 中编写被 0 除的代码，在 catch 中捕获并打印异常信息，在\nfinally 中打印收尾语句。",
    "answer": "",
    "explanation": "解析： 第 8 章考查“面向接口编程”（MainBoard 依赖 PCI 接口而非具体板卡，方\n便扩展）；第 9 章考查 ArithmeticException 捕获以及 finally 块必定执行的特\n性。\n\n  // 第8章作业：PCI 接口与多态\n  interface PCI {\n      void insert();\n      void takeOut();\n  }\n\n  class SoundCard implements PCI {\n      @Override public void insert() { System.out.println(\"声卡已插\n 入！\"); }\n      @Override public void takeOut() { System.out.println(\"声卡已拔\n 出！\"); }\n  }\n\n  class NetworkCard implements PCI {\n      @Override public void insert() { System.out.println(\"网卡已插\n 入！\"); }\n      @Override public void takeOut() { System.out.println(\"网卡已拔\n 出！\"); }\n  }\n\n  class MainBoard {\n      public void usePCICard(PCI card) {\n          card.insert();\n          card.takeOut();\n      }\n  }\n\n  public class Assembler {\n      public static void main(String[] args) {\n          MainBoard mb = new MainBoard();\n          mb.usePCICard(new SoundCard());\n          mb.usePCICard(new NetworkCard());\n      }\n  }\n\n  // 第9章作业：try-catch-finally 异常处理\n  public class ExceptionTest1 {\n      public static void main(String[] args) {\n\n        try {\n            int result = 10 / 0;\n           System.out.println(\"结果：\" + result);\n        } catch (ArithmeticException e) {\n          System.out.println(\"捕获到算术异常：\" + e.getMessage());\n        } finally {\n            System.out.println(\"finally 块执行完毕，资源已清理。\");\n        }\n    }\n}\n\nDataview (inline field '='): Error:\n-- PARSING FAILED ---------------------------------------\n-----------\n\n> 1 | =\n    | ^\n\nExpected one of the following:\n\n'(', 'null', boolean, date, duration, file link, list\n('[1, 2, 3]'), negated field, number, object ('{ a: 1, b:\n2 }'), string, variable\n\nDataview (inline field '='): Error:\n-- PARSING FAILED ---------------------------------------\n-----------\n\n> 1 | =\n    | ^\n\nExpected one of the following:\n\n'(', 'null', boolean, date, duration, file link, list\n('[1, 2, 3]'), negated field, number, object ('{ a: 1, b:\n2 }'), string, variable",
    "origin": "原资料参考代码；PDF 换行可能影响代码，尚未逐题核验",
    "reference": "资料/code-2021-slides.html#c9-q13",
    "referenceLabel": "打开原题与解析",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "slide-1",
    "source": "课件原题 课0",
    "number": "15",
    "kind": "课件原题",
    "slideName": "课0__015",
    "question": "课0.pdf 第 15 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-001.jpg",
    "searchText": "\n练 习 （ 2 ， 3 在 网 站 完 成 ）\n． 1 · 自 己 完 成 Java 开 发 包 的 安 装 ， 并 设 置 环 境 变 量 path ，\n和 工 作 路 径 Classpatho\n· 2 · 参 照 本 讲 例 子 ， 创 建 一 个 名 为 HelloWorldApp 的 java 应\n用 程 序 ， 在 屏 幕 上 简 单 的 显 示 一 句 话 \" He № w 。 rld ！ \" 。\n． 3 · 编 写 一 个 程 序 ， 要 求 程 序 运 行 后 在 屏 幕 上 输 出 ：\nThis is a ] ava program!\n《 《 面 向 对 象 编 程 技 术 》 》\n_ 15 / 16 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原页图像；本题待独立核对与讲解",
    "reference": "资料/slide-extra.html#slide-0-15",
    "referenceLabel": "查看课件题讲解",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "slide-2",
    "source": "课件原题 课3",
    "number": "5",
    "kind": "课件原题",
    "slideName": "课3__005",
    "question": "课3.pdf 第 5 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-002.jpg",
    "searchText": "\n单 选 题\n1 分\n方 法 签 名 由 什 么 组 成 ？\n0\n《 ch03-methods-arrays 》\n方 法 名 + 返 回 举 型\n方 法 名 + 参 数 列 表\n访 问 修 饰 符 + 返 回 类 型\n返 回 类 型 + 参 数 列 表\n_ 5 / 40 页 -\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 20 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "方法名 + 返回类型"
      },
      {
        "value": "B",
        "text": "方法名 + 参数列表"
      },
      {
        "value": "C",
        "text": "访问修饰符 + 返回类型"
      },
      {
        "value": "D",
        "text": "返回类型 + 参数列表"
      }
    ],
    "multiple": false,
    "stem": "20. [单选] 方法签名由什么组成？",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q20",
    "referenceLabel": "查看对应复习题第 20 题讲解",
    "displayAnswer": "对应复习题文件答案：20. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-3",
    "source": "课件原题 课3",
    "number": "13",
    "kind": "课件原题",
    "slideName": "课3__013",
    "question": "课3.pdf 第 13 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-003.jpg",
    "searchText": "\n单 选 题\n1 分\n以 下 哪 个 是 合 法 的 重 载 ？\n0\n《 ch03-methods-arrays 》\nstatic int f(int a) 和 static double f(int a)\nstatic int f(int a) 和 static int f(double a)\nstatic int f(int a) 和 static int f(int b)\nstatic int f(int a) 和 static void f(int a)\n_ 13 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 21 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "static int f(int a) 和 static double f(int a)"
      },
      {
        "value": "B",
        "text": "static int f(int a) 和 static int f(double a)"
      },
      {
        "value": "C",
        "text": "static int f(int a) 和 static int f(int b)"
      },
      {
        "value": "D",
        "text": "static int f(int a) 和 static void f(int a)"
      }
    ],
    "multiple": false,
    "stem": "21. [单选] 以下哪个是合法的重载？",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q21",
    "referenceLabel": "查看对应复习题第 21 题讲解",
    "displayAnswer": "对应复习题文件答案：21. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-4",
    "source": "课件原题 课3",
    "number": "14",
    "kind": "课件原题",
    "slideName": "课3__014",
    "question": "课3.pdf 第 14 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-004.jpg",
    "searchText": "\n单 选 题\n1 分\n关 于 可 变 参 数 int... nu ms ， 以 下 说 法 错 误 的 是 ？\n0\n0\n《 ch03-methods-arrays 》\n在 方 法 内 部 n u m s 就 是 数 组\n可 以 传 多 个 int 实 参\n可 以 放 在 参 数 列 表 任 意 亻 立 置\n一 个 方 法 只 能 有 一 个 可 变 参 数\n_ 14 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 22 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "在方法内部 nums 就是数组"
      },
      {
        "value": "B",
        "text": "可以传多个 int 实参"
      },
      {
        "value": "C",
        "text": "可以放在参数列表任意位置"
      },
      {
        "value": "D",
        "text": "一个方法只能有一个可变参数"
      }
    ],
    "multiple": false,
    "stem": "22. [单选] 关于可变参数 int... nums，以下说法错误的\n是？",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q22",
    "referenceLabel": "查看对应复习题第 22 题讲解",
    "displayAnswer": "对应复习题文件答案：22. C；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-5",
    "source": "课件原题 课3",
    "number": "19",
    "kind": "课件原题",
    "slideName": "课3__019",
    "question": "课3.pdf 第 19 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-005.jpg",
    "searchText": "\n单 选 题\n1 分\n递 归 方 法 必 须 满 足 什 么 条 件 ， 否 则 会 栈 溢 出 ？\n必 须 有 返 回 值\n必 须 有 出 口 ， 且 每 次 调 用 更 接 近 出 口\n必 须 使 用 循 环\n必 须 传 递 数 组\n0\n《 ch03-methods-arrays 》\n_ 19 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 23 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "必须有返回值"
      },
      {
        "value": "B",
        "text": "必须有出口，且每次调用更接近出口"
      },
      {
        "value": "C",
        "text": "必须使用循环"
      },
      {
        "value": "D",
        "text": "必须传递数组"
      }
    ],
    "multiple": false,
    "stem": "23. [单选] 递归方法必须满足什么条件，否则会栈溢出？",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q23",
    "referenceLabel": "查看对应复习题第 23 题讲解",
    "displayAnswer": "对应复习题文件答案：23. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-6",
    "source": "课件原题 课3",
    "number": "23",
    "kind": "课件原题",
    "slideName": "课3__023",
    "question": "课3.pdf 第 23 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-006.jpg",
    "searchText": "\n单 选 题\n1 分\n以 下 哪 个 数 组 创 建 写 法 是 错 误 的 ？\n0\n《 ch03-methods-arrays 》\nint[] a = new int[5];\nint[] b = { 釓 1 ， 4 ， 1 ， 5};\nint[] c = new int[]{3, 1 ， 4 } ；\nint[] d = new int[3]{3, 1 ， 4};\n_ 23 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 24 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "int[] a = new int[5];"
      },
      {
        "value": "B",
        "text": "int[] b = {3, 1, 4, 1, 5};"
      },
      {
        "value": "C",
        "text": "int[] c = new int[]{3, 1, 4};"
      },
      {
        "value": "D",
        "text": "int[] d = new int[3]{3, 1, 4};"
      }
    ],
    "multiple": false,
    "stem": "24. [单选] 以下哪个数组创建写法是错误的？",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q24",
    "referenceLabel": "查看对应复习题第 24 题讲解",
    "displayAnswer": "对应复习题文件答案：24. D；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-7",
    "source": "课件原题 课3",
    "number": "27",
    "kind": "课件原题",
    "slideName": "课3__027",
    "question": "课3.pdf 第 27 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-007.jpg",
    "searchText": "\n单 选 题\n1 分\n关 于 数 组 ， 以 下 说 法 正 确 的 是 ？\n0\n0\n《 ch03-methods-arrays 》\n数 组 创 建 后 可 以 动 态 变 长\narr 」 ength 是 方 法 ， 要 写 arr 」 ength()\n数 组 下 标 从 0 到 length-l\n数 组 不 是 对 象\n_ 27 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 25 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "数组创建后可以动态变长"
      },
      {
        "value": "B",
        "text": "arr.length 是方法，要写 arr.length()"
      },
      {
        "value": "C",
        "text": "数组下标从 0 到 length-1"
      },
      {
        "value": "D",
        "text": "数组不是对象"
      }
    ],
    "multiple": false,
    "stem": "25. [单选] 关于数组，以下说法正确的是？",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q25",
    "referenceLabel": "查看对应复习题第 25 题讲解",
    "displayAnswer": "对应复习题文件答案：25. C；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-8",
    "source": "课件原题 课3",
    "number": "31",
    "kind": "课件原题",
    "slideName": "课3__031",
    "question": "课3.pdf 第 31 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-008.jpg",
    "searchText": "\n单 选 题\n1 分\n二 维 数 组 int[][] a = new int[3][4]; 中 ,a 」 ength 和 a[0] 」 ength 分\n别 是 ？\n0\n0\n《 ch03-methods-arrays 》\n3 和 4\n4 和 3\n3 和 3\n4 和 4\n_ 31 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 26 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "3 和 4"
      },
      {
        "value": "B",
        "text": "4 和 3"
      },
      {
        "value": "C",
        "text": "3 和 3"
      },
      {
        "value": "D",
        "text": "4 和 4"
      }
    ],
    "multiple": false,
    "stem": "26. [单选] 二维数组 int[][] a = new int[3][4]; 中，\na.length 和 a[0].length 分别是？",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q26",
    "referenceLabel": "查看对应复习题第 26 题讲解",
    "displayAnswer": "对应复习题文件答案：26. A；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-9",
    "source": "课件原题 课3",
    "number": "40",
    "kind": "课件原题",
    "slideName": "课3__040",
    "question": "课3.pdf 第 40 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-009.jpg",
    "searchText": "\n课 堂 思 考\n为 什 么 swap(), b) 交 换 两 个 int 一 定 失 败 ？\n0\na.length 和 a[o] .length 分 另 刂 是 什 么 ？\nsystem. out · println(a) 打 印 数 组 为 什 么 是 乱 码 ？\n本 章 小 结\n《 ch03-methods-arrays 》\n40\n_ 40 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原页图像；本题待独立核对与讲解",
    "reference": "资料/slide-extra.html#slide-3-40",
    "referenceLabel": "查看课件题讲解",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "slide-10",
    "source": "课件原题 课4.2",
    "number": "8",
    "kind": "课件原题",
    "slideName": "课4.2__008",
    "question": "课4.2.pdf 第 8 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-010.jpg",
    "searchText": "\n单 选 题\n1 分\n实 例 字 段 和 静 态 字 段 的 区 别 是 0 。\n0\n0\n0\n《 ch04-classes-objects-encapsuIation 》\n实 例 字 段 全 类 一 份\n静 态 字 段 每 个 对 象 一 份\n实 例 字 段 每 个 对 象 一 份 ， 静 态 字 段 全 类 一 份\n没 有 区 别\n_ 8 / 22 页 -\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 34 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "实例字段全类一份"
      },
      {
        "value": "B",
        "text": "静态字段每个对象一份"
      },
      {
        "value": "C",
        "text": "实例字段每个对象一份，静态字段全类一份"
      },
      {
        "value": "D",
        "text": "没有区别"
      }
    ],
    "multiple": false,
    "stem": "34. [单选] 实例字段和静态字段的区别是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q34",
    "referenceLabel": "查看对应复习题第 34 题讲解",
    "displayAnswer": "对应复习题文件答案：34. C；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-11",
    "source": "课件原题 课4.2",
    "number": "9",
    "kind": "课件原题",
    "slideName": "课4.2__009",
    "question": "课4.2.pdf 第 9 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-011.jpg",
    "searchText": "\n单 选 题\n1 分\n为 什 么 main 方 法 必 须 是 static?\n0\n0\n因 为 程 序 启 动 时 没 有 对 象\n因 为 main 是 关 键 字\n因 为 main 不 能 有 返 回 值\n因 为 main 属 于 类\n《 ch04-classes-objects-encapsuIation 》\n_ 9 / 22 页 -\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 35 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "因为程序启动时没有对象"
      },
      {
        "value": "B",
        "text": "因为 main 是关键字"
      },
      {
        "value": "C",
        "text": "因为 main 不能有返回值"
      },
      {
        "value": "D",
        "text": "因为 main 属于类"
      }
    ],
    "multiple": false,
    "stem": "35. [单选] 为什么 main 方法必须是 static？",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q35",
    "referenceLabel": "查看对应复习题第 35 题讲解",
    "displayAnswer": "对应复习题文件答案：35. A（传统入口）；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-12",
    "source": "课件原题 课4.2",
    "number": "10",
    "kind": "课件原题",
    "slideName": "课4.2__010",
    "question": "课4.2.pdf 第 10 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-012.jpg",
    "searchText": "\n单 选 题\n1 分\n定 义 一 个 无 返 回 值 的 方 法 f ， 使 得 使 用 类 名 就 能 访 问 讠 亥 方 法 ， 该 方\n法 头 的 形 式 是 （ ） 。\n0\n0\nabstract void f()\nfinal void f()\nstatic void f()\npublic void f()\n《 ch04-classes-objects-encapsuIation 》\n_ 10 / 22 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 36 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "abstract void f()"
      },
      {
        "value": "B",
        "text": "final void f()"
      },
      {
        "value": "C",
        "text": "static void f()"
      },
      {
        "value": "D",
        "text": "public void f()"
      }
    ],
    "multiple": false,
    "stem": "36. [单选] 定义一个无返回值的方法 f，使得使用类名就能\n访问该方法，该方法头的形式是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q36",
    "referenceLabel": "查看对应复习题第 36 题讲解",
    "displayAnswer": "对应复习题文件答案：36. C；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-13",
    "source": "课件原题 课4.2",
    "number": "11",
    "kind": "课件原题",
    "slideName": "课4.2__011",
    "question": "课4.2.pdf 第 11 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-013.jpg",
    "searchText": "\n单 选 题\n1 分\n下 面 关 于 static 的 说 法 ， 正 确 的 是 （ ） 。\n0\n0\n0\n静 态 方 法 中 可 以 直 接 访 问 实 例 字 段\n静 态 字 段 每 个 对 象 一 份\n静 态 成 员 属 于 类 ， 不 属 于 某 个 对 象\n静 态 方 法 必 须 通 过 对 象 调 用\n《 ch04-classes-objects-encapsuIation 》\n_ 11 / 22 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 37 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "静态方法中可以直接访问实例字段"
      },
      {
        "value": "B",
        "text": "静态字段每个对象一份"
      },
      {
        "value": "C",
        "text": "静态成员属于类，不属于某个对象"
      },
      {
        "value": "D",
        "text": "静态方法必须通过对象调用"
      }
    ],
    "multiple": false,
    "stem": "37. [单选] 下面关于 static 的说法，正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q37",
    "referenceLabel": "查看对应复习题第 37 题讲解",
    "displayAnswer": "对应复习题文件答案：37. C；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-14",
    "source": "课件原题 课4.3",
    "number": "6",
    "kind": "课件原题",
    "slideName": "课4.3__006",
    "question": "课4.3.pdf 第 6 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-014.jpg",
    "searchText": "\n单 选 题\n1 分\n封 装 的 主 要 目 的 是 什 么 ？\n提 高 运 行 速 度\n隐 藏 实 现 细 节 ， 保 护 数 据\n0\n减 少 代 码 量\n方 便 继 承\n《 ch04-classes-objects-encapsuIation 》\n_ 6 / 20 页 -\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 38 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "提高运行速度"
      },
      {
        "value": "B",
        "text": "隐藏实现细节，保护数据"
      },
      {
        "value": "C",
        "text": "减少代码量"
      },
      {
        "value": "D",
        "text": "方便继承"
      }
    ],
    "multiple": false,
    "stem": "38. [单选] 封装的主要目的是什么？",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q38",
    "referenceLabel": "查看对应复习题第 38 题讲解",
    "displayAnswer": "对应复习题文件答案：38. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-15",
    "source": "课件原题 课4.3",
    "number": "11",
    "kind": "课件原题",
    "slideName": "课4.3__011",
    "question": "课4.3.pdf 第 11 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-015.jpg",
    "searchText": "\n单 选 题\n1 分\n下 面 哪 种 访 问 控 制 修 饰 多 饰 的 成 员 只 允 许 在 本 类 中 访 问 。 0\n0\n0\nprivate\npackage( 默 认 ）\nprotected\npublic\n《 ch04-classes-objects-encapsuIation 》\n_ 11 / 20 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 39 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "private"
      },
      {
        "value": "B",
        "text": "package（默认）"
      },
      {
        "value": "C",
        "text": "protected"
      },
      {
        "value": "D",
        "text": "public"
      }
    ],
    "multiple": false,
    "stem": "39. [单选] 下面哪种访问控制修饰符修饰的成员只允许在本\n类中访问？",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q39",
    "referenceLabel": "查看对应复习题第 39 题讲解",
    "displayAnswer": "对应复习题文件答案：39. A；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-16",
    "source": "课件原题 课4.3",
    "number": "12",
    "kind": "课件原题",
    "slideName": "课4.3__012",
    "question": "课4.3.pdf 第 12 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-016.jpg",
    "searchText": "\n单 选 题\n1 分\n关 于 访 问 控 制 ， 下 列 说 法 不 正 确 的 是 0 。\n0\nprivate 只 能 本 类 访 问\nprotected 同 包 和 子 类 可 访 问\n默 认 权 限 同 包 可 访 问\npublic 只 能 同 包 访 问\n《 ch04-classes-objects-encapsuIation 》\n_ 12 / 20 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 40 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "private 只能本类访问"
      },
      {
        "value": "B",
        "text": "protected 同包和子类可访问"
      },
      {
        "value": "C",
        "text": "默认权限同包可访问"
      },
      {
        "value": "D",
        "text": "public 只能同包访问"
      }
    ],
    "multiple": false,
    "stem": "40. [单选] 关于访问控制，下列说法不正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q40",
    "referenceLabel": "查看对应复习题第 40 题讲解",
    "displayAnswer": "对应复习题文件答案：40. D；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-17",
    "source": "课件原题 课4.3",
    "number": "15",
    "kind": "课件原题",
    "slideName": "课4.3__015",
    "question": "课4.3.pdf 第 15 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-017.jpg",
    "searchText": "\n单 选 题\n1 分\n关 于 包 的 说 法 ， 正 确 的 是 （ ） 。\n0\n0\npackage 语 句 必 须 放 在 文 件 第 一\n包 名 必 须 大 写\nimport 可 以 导 入 所 有 类\n包 没 有 命 名 空 间 作 用\n行\n《 ch04-classes-objects-encapsuIation 》\n_ 15 / 20 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 41 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "package 语句必须放在文件第一行"
      },
      {
        "value": "B",
        "text": "包名必须大写"
      },
      {
        "value": "C",
        "text": "import 可以导入所有类"
      },
      {
        "value": "D",
        "text": "包没有命名空间作用"
      }
    ],
    "multiple": false,
    "stem": "41. [单选] 关于包的说法，正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q41",
    "referenceLabel": "查看对应复习题第 41 题讲解",
    "displayAnswer": "对应复习题文件答案：41. 无完全准确选项（课堂意图 A）；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-18",
    "source": "课件原题 课4",
    "number": "7",
    "kind": "课件原题",
    "slideName": "课4__007",
    "question": "课4.pdf 第 7 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-018.jpg",
    "searchText": "\n主 观 题\n1 0 分\n绘 出 一 个 类 B 。 x 图 ， 该 类 刨 乱\n三 个 私 有 域 表 示 长 宽 高 ，\n每 个 域 的 get 和 set 方 法\n计 算 B 。 x 对 象 体 积 的 公 共 方 法 getV 。 | ume()\n《 ch04-classes-objects-encapsuIation 》\n_ 7 / 25 页 -\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原页图像；本题待独立核对与讲解",
    "reference": "资料/slide-extra.html#slide-4-7",
    "referenceLabel": "查看课件题讲解",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "slide-19",
    "source": "课件原题 课4",
    "number": "18",
    "kind": "课件原题",
    "slideName": "课4__018",
    "question": "课4.pdf 第 18 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-019.jpg",
    "searchText": "\n单 选 题\n1 分\n有 一 个 类 A ， 下 面 是 其 构 造 器 声 明 ， 正 确 的 是 0 。\nvoid A 0 { }\nA f(A a) { retu rn a; }\nvoid A(int × ） { }\n0\n《 ch04-classes-objects-encapsuIation 》\n_ 18 / 25 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 29 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "void A() {}"
      },
      {
        "value": "B",
        "text": "A f(A a) { return a; }"
      },
      {
        "value": "C",
        "text": "void A(int x) {}"
      },
      {
        "value": "D",
        "text": "A() {}"
      }
    ],
    "multiple": false,
    "stem": "29. [单选] 有一个类 A，下面是其构造器声明，正确的\n是（）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q29",
    "referenceLabel": "查看对应复习题第 29 题讲解",
    "displayAnswer": "对应复习题文件答案：29. D；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-20",
    "source": "课件原题 课4",
    "number": "19",
    "kind": "课件原题",
    "slideName": "课4__019",
    "question": "课4.pdf 第 19 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-020.jpg",
    "searchText": "\n单 选 题\n1 分\n关 于 构 造 器 ， 下 列 说 法 正 确 的 是 （ ） 。\n0\n构 造 器 可 以 有 返 回 值\n构 造 器 必 须 与 类 名 相 同\n构 造 器 必 须 用 void 声 明\n一 个 类 只 能 有 一 个 构 造 器\n《 ch04-classes-objects-encapsuIation 》\n_ 19 / 25 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 30 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "构造器可以有返回值"
      },
      {
        "value": "B",
        "text": "构造器必须与类名相同"
      },
      {
        "value": "C",
        "text": "构造器必须用 void 声明"
      },
      {
        "value": "D",
        "text": "一个类只能有一个构造器"
      }
    ],
    "multiple": false,
    "stem": "30. [单选] 关于构造器，下列说法正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q30",
    "referenceLabel": "查看对应复习题第 30 题讲解",
    "displayAnswer": "对应复习题文件答案：30. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-21",
    "source": "课件原题 课4",
    "number": "21",
    "kind": "课件原题",
    "slideName": "课4__021",
    "question": "课4.pdf 第 21 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-021.jpg",
    "searchText": "\n单 选 题\n1 分\n下 面 关 于 方 法 的 说 法 ， 不 正 确 的 是 0 。\n0\n0\nJava 中 构 造 器 名 必 须 和 类 名 相 同\n方 法 体 是 对 方 法 的 实 现 包 括 变 量 声 明 和 合 氵 去 语 句\n如 果 一 个 类 定 义 了 构 造 器 ， 仍 可 以 使 用 该 类 的 默 认 构 造 器\n类 的 私 有 方 氵 去 不 能 被 其 他 类 直 接 访 问\n《 ch04-classes-objects-encapsuIation 》\n_ 21 / 25 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 31 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "Java 中构造器名必须和类名相同"
      },
      {
        "value": "B",
        "text": "方法体是对方法的实现，包括变量声明和合法语句"
      },
      {
        "value": "C",
        "text": "如果一个类定义了构造器，仍可以使用该类的默认构造器"
      },
      {
        "value": "D",
        "text": "类的私有方法不能被其他类直接访问"
      }
    ],
    "multiple": false,
    "stem": "31. [单选] 下面关于方法的说法，不正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q31",
    "referenceLabel": "查看对应复习题第 31 题讲解",
    "displayAnswer": "对应复习题文件答案：31. C；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-22",
    "source": "课件原题 课4",
    "number": "22",
    "kind": "课件原题",
    "slideName": "课4__022",
    "question": "课4.pdf 第 22 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-022.jpg",
    "searchText": "\n单 选 题\n1 分\n如 果 一 个 类 已 经 定 义 了 Student(String name), 还 想 使 用 new\nStudent(), 应 该 怎 么 做 （ ） 。\n直 接 使 用 丿 ava 会 自 动 提 供\n再 定 义 一 个 Student() { }\n把 Student(String name) 改 成 void Student(String name)\n0\n不 能 实 现\n《 ch04-classes-objects-encapsuIation 》\n_ 22 / 25 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 32 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "直接使用，Java 会自动提供"
      },
      {
        "value": "B",
        "text": "再定义一个 Student() {}"
      },
      {
        "value": "C",
        "text": "把 Student(String name) 改成 void Student(String\n name)"
      },
      {
        "value": "D",
        "text": "不能实现"
      }
    ],
    "multiple": false,
    "stem": "32. [单选] 如果一个类已经定义了 Student(String nam\ne)，还想使用 new Student()，应该怎么做（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q32",
    "referenceLabel": "查看对应复习题第 32 题讲解",
    "displayAnswer": "对应复习题文件答案：32. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-23",
    "source": "课件原题 课4",
    "number": "25",
    "kind": "课件原题",
    "slideName": "课4__025",
    "question": "课4.pdf 第 25 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-023.jpg",
    "searchText": "\n单 选 题\n1 分\n参 数 和 字 段 重 名 时 ， 用 哪 个 关 键 字 区 分 ？\n0\nsuper\nthis\nself\nthat\n《 ch04-classes-objects-encapsuIation 》\n_ 25 / 25 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 33 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "super"
      },
      {
        "value": "B",
        "text": "this"
      },
      {
        "value": "C",
        "text": "self"
      },
      {
        "value": "D",
        "text": "that"
      }
    ],
    "multiple": false,
    "stem": "33. [单选] 参数和字段重名时，用哪个关键字区分？",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q33",
    "referenceLabel": "查看对应复习题第 33 题讲解",
    "displayAnswer": "对应复习题文件答案：33. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-24",
    "source": "课件原题 课5.2",
    "number": "7",
    "kind": "课件原题",
    "slideName": "课5.2__007",
    "question": "课5.2.pdf 第 7 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-024.jpg",
    "searchText": "\n单 选 题\n1 分\n1 ． 执 行 向 下 转 型 时 ， 若 类 型 不 匹 配 ， 运 行 时 会 抛 出 （ ） 异 常 。\n0\nNullP0interException\nCIassCastException\nCIassN0tFoundException\nlllegalArgumentException\n《 ch05-inheritance-poIymorphism 》\n_ 7 / 29 页 -\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 53 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "NullPointerException"
      },
      {
        "value": "B",
        "text": "ClassCastException"
      },
      {
        "value": "C",
        "text": "ClassNotFoundException"
      },
      {
        "value": "D",
        "text": "IllegalArgumentException"
      }
    ],
    "multiple": false,
    "stem": "53. [单选] 执行向下转型时若类型不匹配，运行时会抛\n出（）异常。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q53",
    "referenceLabel": "查看对应复习题第 53 题讲解",
    "displayAnswer": "对应复习题文件答案：53. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-25",
    "source": "课件原题 课5.2",
    "number": "8",
    "kind": "课件原题",
    "slideName": "课5.2__008",
    "question": "课5.2.pdf 第 8 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-025.jpg",
    "searchText": "\n单 选 题\n1 分\n2 ． 关 于 向 上 转 型 ， 下 列 说 法 正 确 的 是 0 。\n0\n必 须 使 用 强 制 类 型 转 换\n是 自 动 、 安 全 的 类 型 转 换\n运 行 时 一 定 抛 出 异 常\n只 能 发 生 在 接 口 之 间\n《 ch05-inheritance-poIymorphism 》\n_ 8 / 29 页 -\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 54 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "必须使用强制类型转换"
      },
      {
        "value": "B",
        "text": "是自动、安全的类型转换"
      },
      {
        "value": "C",
        "text": "运行时一定抛出异常"
      },
      {
        "value": "D",
        "text": "只能发生在接口之间"
      }
    ],
    "multiple": false,
    "stem": "54. [单选] 关于向上转型，下列说法正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q54",
    "referenceLabel": "查看对应复习题第 54 题讲解",
    "displayAnswer": "对应复习题文件答案：54. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-26",
    "source": "课件原题 课5.2",
    "number": "9",
    "kind": "课件原题",
    "slideName": "课5.2__009",
    "question": "课5.2.pdf 第 9 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-026.jpg",
    "searchText": "\n单 选 题\n1 分\n3.Animal a = new Dog0; a.eat(); 中 ， 实 际 执 行 哪 个 eat 方 法 取 决 于 （ ） 。\n0\n0\n0\n变 量 a 的 静 态 类 型\n变 量 a 的 动 态 类 型\n编 译 器 的 随 机 选 择\nDog 类 是 否 final\n《 ch05-inheritance-poIymorphism 》\n_ 9 / 29 页 -\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 55 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "变量 a 的静态类型"
      },
      {
        "value": "B",
        "text": "变量 a 的动态类型"
      },
      {
        "value": "C",
        "text": "编译器的随机选择"
      },
      {
        "value": "D",
        "text": "Dog 类是否 final"
      }
    ],
    "multiple": false,
    "stem": "55. [单选] Animal a = new Dog(); a.eat(); 中，实际执\n行哪个 eat 方法取决于（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q55",
    "referenceLabel": "查看对应复习题第 55 题讲解",
    "displayAnswer": "对应复习题文件答案：55. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-27",
    "source": "课件原题 课5.2",
    "number": "17",
    "kind": "课件原题",
    "slideName": "课5.2__017",
    "question": "课5.2.pdf 第 17 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-027.jpg",
    "searchText": "\n单 选 题\n1 分\n1 ． 关 于 fina | 修 饰 符 ， 以 下 说 法 正 确 的 是 （ ） 。\n0\nfi n a | 类 不 能 有 子 类 ， 但 其 方 法 可 以 被 重 写\nfi n a | 方 法 不 能 被 重 写 ， 也 不 能 被 重 载\nfi n a 吲 用 变 量 指 向 的 对 象 状 态 不 能 改 变\nfi n a | 方 法 不 能 被 子 类 重 写 ， 但 可 以 被 重 载\n《 ch05-inheritance-poIymorphism 》\n_ 17 / 29 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 56 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "final 类不能有子类，但其方法可以被重写"
      },
      {
        "value": "B",
        "text": "final 方法不能被重写，也不能被重载"
      },
      {
        "value": "C",
        "text": "final 引用变量指向的对象状态不能改变"
      },
      {
        "value": "D",
        "text": "final 方法不能被子类重写，但可以被重载"
      }
    ],
    "multiple": false,
    "stem": "56. [单选] 关于 final 修饰符，以下说法正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q56",
    "referenceLabel": "查看对应复习题第 56 题讲解",
    "displayAnswer": "对应复习题文件答案：56. D；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-28",
    "source": "课件原题 课5.2",
    "number": "18",
    "kind": "课件原题",
    "slideName": "课5.2__018",
    "question": "课5.2.pdf 第 18 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-028.jpg",
    "searchText": "\n单 选 题\n1 分\n3.final 修 饰 的 引 用 变 量 0 。\n0\n0\n不 能 再 指 向 其 他 对 象\n指 向 的 对 象 内 容 也 不 能 修 改\n只 能 修 饰 基 本 类 型\n等 价 于 static\n《 ch05-inheritance-poIymorphism 》\n_ 18 / 29 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 57 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "不能再指向其他对象"
      },
      {
        "value": "B",
        "text": "指向的对象内容也不能修改"
      },
      {
        "value": "C",
        "text": "只能修饰基本类型"
      },
      {
        "value": "D",
        "text": "等价于 static"
      }
    ],
    "multiple": false,
    "stem": "57. [单选] final 修饰的引用变量（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q57",
    "referenceLabel": "查看对应复习题第 57 题讲解",
    "displayAnswer": "对应复习题文件答案：57. A；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-29",
    "source": "课件原题 课5.2",
    "number": "24",
    "kind": "课件原题",
    "slideName": "课5.2__024",
    "question": "课5.2.pdf 第 24 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-029.jpg",
    "searchText": "\n多 选 题\n1 分\n下 面 描 述 正 确 的 有\n0\n0\n《 ch05-inheritance-poIymorphism 》\n包 含 一 个 抽 象 方 法 的 类 是 abstract 类 。\n一 个 abstract 类 中 可 以 有 有 final 方 法 。\n一 个 static 方 法 可 以 是 抽 象 的 。\n_ 24 / 29 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 58 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "包含一个抽象方法的类是 abstract 类"
      },
      {
        "value": "B",
        "text": "一个 abstract 类中可以有 final 方法"
      },
      {
        "value": "C",
        "text": "一个 static 方法可以是抽象的"
      }
    ],
    "multiple": true,
    "stem": "58. [多选] 下面描述正确的有（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q58",
    "referenceLabel": "查看对应复习题第 58 题讲解",
    "displayAnswer": "对应复习题文件答案：58. A、B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-30",
    "source": "课件原题 课5.2",
    "number": "25",
    "kind": "课件原题",
    "slideName": "课5.2__025",
    "question": "课5.2.pdf 第 25 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-030.jpg",
    "searchText": "\n单 选 题\n1 分\n1 下 列 关 于 抽 象 类 的 说 法 错 误 的 是 0 。\n0\n抽 象 类 可 以 包 含 非 抽 象 方 法\n抽 象 类 可 以 包 含 构 造 器 （ 供 子 类 通 过 su periB 用 ）\n抽 象 类 不 能 用 new 直 接 实 例 化\n只 要 含 有 任 亻 可 方 氵 去 的 类 都 必 须 声 明 为 abstract\n《 ch05-inheritance-poIymorphism 》\n_ 25 / 29 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 59 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "抽象类可以包含非抽象方法"
      },
      {
        "value": "B",
        "text": "抽象类可以包含构造器（供子类通过 super 调用）"
      },
      {
        "value": "C",
        "text": "抽象类不能用 new 直接实例化"
      },
      {
        "value": "D",
        "text": "只要含有任何方法的类都必须声明为 abstract"
      }
    ],
    "multiple": false,
    "stem": "59. [单选] 下列关于抽象类的说法，错误的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q59",
    "referenceLabel": "查看对应复习题第 59 题讲解",
    "displayAnswer": "对应复习题文件答案：59. D；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-31",
    "source": "课件原题 课5.2",
    "number": "26",
    "kind": "课件原题",
    "slideName": "课5.2__026",
    "question": "课5.2.pdf 第 26 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-031.jpg",
    "searchText": "\n单 选 题\n1 分\n2 ． 抽 象 类 中 的 抽 象 方 法 0 。\n0\n0\n必 须 写 方 法 体\n只 自 乬 被 static 修 饰\n没 有 方 法 体 ， 由 非 抽 象 子 类 实 现\n不 能 被 重 写\n《 ch05-inheritance-poIymorphism 》\n_ 26 / 29 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 60 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "必须写方法体"
      },
      {
        "value": "B",
        "text": "只能被 static 修饰"
      },
      {
        "value": "C",
        "text": "没有方法体，由非抽象子类实现"
      },
      {
        "value": "D",
        "text": "不能被重写"
      }
    ],
    "multiple": false,
    "stem": "60. [单选] 抽象类中的抽象方法（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q60",
    "referenceLabel": "查看对应复习题第 60 题讲解",
    "displayAnswer": "对应复习题文件答案：60. C；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-32",
    "source": "课件原题 课5.3",
    "number": "8",
    "kind": "课件原题",
    "slideName": "课5.3__008",
    "question": "课5.3.pdf 第 8 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-032.jpg",
    "searchText": "\n单 选 题\n1 分\n1 ． 关 于 ObJect 类 ， 下 列 说 法 正 确 的 是 （ ） 。\n0\n只 有 显 式 写 extends ObJect 的 类 才 继 承 ObJect\nObJect 是 Java 中 所 有 类 的 直 接 或 间 接 父 类\nObJect 类 中 的 equals 默 认 比 较 对 象 内 容\nObject 类 中 的 toString 默 认 返 回 对 象 内 容\n《 ch05-inheritance-poIymorphism 》\n_ 8 / 12 页 -\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 61 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "只有显式写 extends Object 的类才继承 Object"
      },
      {
        "value": "B",
        "text": "Object 是 Java 中所有类的直接或间接父类"
      },
      {
        "value": "C",
        "text": "Object 类中的 equals 默认比较对象内容"
      },
      {
        "value": "D",
        "text": "Object 类中的 toString 默认返回对象内容"
      }
    ],
    "multiple": false,
    "stem": "61. [单选] 关于 Object 类，下列说法正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q61",
    "referenceLabel": "查看对应复习题第 61 题讲解",
    "displayAnswer": "对应复习题文件答案：61. B（根类语境）；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-33",
    "source": "课件原题 课5.3",
    "number": "9",
    "kind": "课件原题",
    "slideName": "课5.3__009",
    "question": "课5.3.pdf 第 9 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-033.jpg",
    "searchText": "\n单 选 题\n1 分\n2 ． 只 重 写 equals 而 不 重 写 hashCode, 可 能 导 致 （ ） 。\n0\n0\n0\n编 译 错 误\n对 象 无 法 放 入 HashSet 或 HashMap 并 正 确 查 找\n对 象 不 能 调 用 toString\n对 象 不 能 向 上 转 型\n《 ch05-inheritance-poIymorphism 》\n_ 9 / 12 页 -\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 62 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "编译错误"
      },
      {
        "value": "B",
        "text": "对象无法放入 HashSet 或 HashMap 并正确查找"
      },
      {
        "value": "C",
        "text": "对象不能调用 toString"
      },
      {
        "value": "D",
        "text": "对象不能向上转型"
      }
    ],
    "multiple": false,
    "stem": "62. [单选] 只重写 equals 而不重写 hashCode，可能导致\n（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q62",
    "referenceLabel": "查看对应复习题第 62 题讲解",
    "displayAnswer": "对应复习题文件答案：62. B（意图）；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-34",
    "source": "课件原题 课5.3",
    "number": "10",
    "kind": "课件原题",
    "slideName": "课5.3__010",
    "question": "课5.3.pdf 第 10 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-034.jpg",
    "searchText": "\n单 选 题\n1 分\n下 列 关 于 方 法 重 写 0 的 说 法 ， 正 确 的 是 0 。\n重 写 方 法 的 参 数 列 表 可 以 与 被 重 写 方 法 不 同\n重 写 方 法 的 返 回 类 型 可 以 是 被 重 写 方 法 返 回 类 型 的 子 类 型\n0\n重 写 方 法 的 访 问 权 限 可 以 比 被 重 写 方 氵 去 更 严 格\n重写方法必须用@Ove rri d e 注 解 标 注\n《 ch05-inheritance-poIymorphism 》\n_ 10 / 12 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 63 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "重写方法的参数列表可以与被重写方法不同"
      },
      {
        "value": "B",
        "text": "重写方法的返回类型可以是被重写方法返回类型的子类型"
      },
      {
        "value": "C",
        "text": "重写方法的访问权限可以比被重写方法更严格"
      },
      {
        "value": "D",
        "text": "重写方法必须用 @Override 注解标注"
      }
    ],
    "multiple": false,
    "stem": "63. [单选] 下列关于方法重写的说法，正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q63",
    "referenceLabel": "查看对应复习题第 63 题讲解",
    "displayAnswer": "对应复习题文件答案：63. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-35",
    "source": "课件原题 课5.3",
    "number": "11",
    "kind": "课件原题",
    "slideName": "课5.3__011",
    "question": "课5.3.pdf 第 11 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-035.jpg",
    "searchText": "\n单 选 题\n1 分\n关 于 抽 象 类 与 抽 象 方 法 ， 下 列 说 法 钅 吴 的 是 0 。\n0\n0\n含 有 抽 象 方 法 的 类 必 须 声 明 为 abstract\n抽 象 类 不 能 使 用 new 直 接 实 例 化\n抽 象 类 中 不 能 包 含 普 通 方 法\n非 抽 象 子 类 必 须 实 现 全 高 象 方 法\n《 ch05-inheritance-poIymorphism 》\n_ 11 / 12 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 64 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "含有抽象方法的类必须声明为 abstract"
      },
      {
        "value": "B",
        "text": "抽象类不能使用 new 直接实例化"
      },
      {
        "value": "C",
        "text": "抽象类中不能包含普通方法"
      },
      {
        "value": "D",
        "text": "非抽象子类必须实现全部抽象方法"
      }
    ],
    "multiple": false,
    "stem": "64. [单选] 关于抽象类与抽象方法，下列说法错误的\n是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q64",
    "referenceLabel": "查看对应复习题第 64 题讲解",
    "displayAnswer": "对应复习题文件答案：64. C；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-36",
    "source": "课件原题 课5.3",
    "number": "12",
    "kind": "课件原题",
    "slideName": "课5.3__012",
    "question": "课5.3.pdf 第 12 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-036.jpg",
    "searchText": "\n单 选 题\n1 分\n下 列 关 于 多 态 的 说 法 ， 正 确 的 是 （ ） 。\n0\n编 译 时 看 右 边 ， 运 行 时 看 左 边\n能 调 用 哪 些 方 法 由 引 用 变 量 的 静 态 类 型 决 定\n实 际 执 行 哪 个 方 法 由 引 用 变 量 的 静 态 类 型 决 定\n字 段 访 问 与 方 法 调 用 都 采 用 动 态 绑 定\n《 ch05-inheritance-poIymorphism 》\n_ 12 / 12 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 65 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "编译时看右边，运行时看左边"
      },
      {
        "value": "B",
        "text": "能调用哪些方法由引用变量的静态类型决定"
      },
      {
        "value": "C",
        "text": "实际执行哪个方法由引用变量的静态类型决定"
      },
      {
        "value": "D",
        "text": "字段访问与方法调用都采用动态绑定"
      }
    ],
    "multiple": false,
    "stem": "65. [单选] 下列关于多态的说法，正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q65",
    "referenceLabel": "查看对应复习题第 65 题讲解",
    "displayAnswer": "对应复习题文件答案：65. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-37",
    "source": "课件原题 课5",
    "number": "12",
    "kind": "课件原题",
    "slideName": "课5__012",
    "question": "课5.pdf 第 12 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-037.jpg",
    "searchText": "\n单 选 题\n1 分\n1 ． 关 于 继 承 ， 下 列 说 氵 去 正 确 的 是 （ ） 。\n0\n0\nJava 支 持 一 个 类 继 承 多 个 直 接 父 类\n子 类 可 以 继 承 父 类 的 私 有 成 员 并 直 接 访 问\n子 类 可 以 继 承 父 类 的 公 有 和 受 亻 尉 户 成 员\n构 造 器 可 以 被 继 承\n《 ch05-inheritance-poIymorphism 》\n_ 12 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 44 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "Java 支持一个类继承多个直接父类"
      },
      {
        "value": "B",
        "text": "子类可以继承父类的私有成员并直接访问"
      },
      {
        "value": "C",
        "text": "子类可以继承父类的公有和受保护成员"
      },
      {
        "value": "D",
        "text": "构造器可以被继承"
      }
    ],
    "multiple": false,
    "stem": "44. [单选] 关于继承，下列说法正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q44",
    "referenceLabel": "查看对应复习题第 44 题讲解",
    "displayAnswer": "对应复习题文件答案：44. C；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-38",
    "source": "课件原题 课5",
    "number": "13",
    "kind": "课件原题",
    "slideName": "课5__013",
    "question": "课5.pdf 第 13 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-038.jpg",
    "searchText": "\n单 选 题\n1 分\n2 ． 关 于 Java 继 承 ， 下 列 说 法 错 误 的 是 （ ） 。\n0\n0\nJava 只 支 持 单 继 承\n所 有 类 都 直 接 或 间 接 继 承 ObJect\n子 类 可 以 继 承 父 类 的 构 造 器\n私 有 字 段 存 在 于 子 类 对 象 中 ， 但 子 类 不 能 妾 访 问\n《 ch05-inheritance-poIymorphism 》\n_ 13 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 45 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "Java 只支持单继承"
      },
      {
        "value": "B",
        "text": "所有类都直接或间接继承 Object"
      },
      {
        "value": "C",
        "text": "子类可以继承父类的构造器"
      },
      {
        "value": "D",
        "text": "私有字段存在于子类对象中，但子类不能直接访问"
      }
    ],
    "multiple": false,
    "stem": "45. [单选] 关于 Java 继承，下列说法错误的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q45",
    "referenceLabel": "查看对应复习题第 45 题讲解",
    "displayAnswer": "对应复习题文件答案：45. C；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-39",
    "source": "课件原题 课5",
    "number": "17",
    "kind": "课件原题",
    "slideName": "课5__017",
    "question": "课5.pdf 第 17 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-039.jpg",
    "searchText": "\n主 观 题\n1 0 分\n定 义 一 个 名 为 Anima 啲 类 ， 该 类 中 有 一 个 名 为 cry 的 非 抽 象 方 法 ， 该\n方 法 无 参 、 无 返 回 值 、 什 么 也 不 做 。 利 用 动 物 类 派 生 一 个 名 为 Dog 的\n类 ， 重 写 其 父 类 的 cry 方 法 ， 输 出 提 示 字 符 串 “ a dog:\nbark,bark,bark\"o 利 用 动 物 类 派 生 一 个 名 为 cat 的 类 ， 重 写 其 父 类 的\ncry 方 法 ， 车 俞 出 提 示 字 符 串 “ lt's a cat: meow,meow,meow\"\n《 ch05-inheritance-poIymorphism 》\n_ 17 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原页图像；本题待独立核对与讲解",
    "reference": "资料/slide-extra.html#slide-5-17",
    "referenceLabel": "查看课件题讲解",
    "displayAnswer": "请先自行完成，再对照参考资料。"
  },
  {
    "id": "slide-40",
    "source": "课件原题 课5",
    "number": "27",
    "kind": "课件原题",
    "slideName": "课5__027",
    "question": "课5.pdf 第 27 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-040.jpg",
    "searchText": "\n单 选 题\n1 分\n可 以 使 用 super 关 键 字 来 访 问 父 类 的 构 造 方 法\n对\n《 ch05-inheritance-poIymorphism 》\n_ 27 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 46 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "对"
      },
      {
        "value": "B",
        "text": "错"
      }
    ],
    "multiple": false,
    "stem": "46. [判断] 可以使用 super 关键字来访问父类的构造方\n法。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q46",
    "referenceLabel": "查看对应复习题第 46 题讲解",
    "displayAnswer": "对应复习题文件答案：46. A（对）；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-41",
    "source": "课件原题 课5",
    "number": "28",
    "kind": "课件原题",
    "slideName": "课5__028",
    "question": "课5.pdf 第 28 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-041.jpg",
    "searchText": "\n单 选 题\n1 分\n使 用 super 关 键 字 调 用 父 类 的 构 造 方 法 必 须 在\n子 类 构 造 方 法 的 第 一 行\n对\n《 ch05-inheritance-poIymorphism 》\n_ 28 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 47 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "对"
      },
      {
        "value": "B",
        "text": "错"
      }
    ],
    "multiple": false,
    "stem": "47. [判断] 使用 super 关键字调用父类的构造方法必须在\n子类构造方法的第一行。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q47",
    "referenceLabel": "查看对应复习题第 47 题讲解",
    "displayAnswer": "对应复习题文件答案：47. A（Java 8-21）；Java 25 不绝对；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-42",
    "source": "课件原题 课5",
    "number": "29",
    "kind": "课件原题",
    "slideName": "课5__029",
    "question": "课5.pdf 第 29 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-042.jpg",
    "searchText": "\n单 选 题\n1 分\n1 ． 下 列 关 于 方 法 重 写 0 的 说 氵 去 ， 正 确 的 是 （ ） 。\n重 写 方 法 的 参 数 列 表 可 以 与 被 重 写 方 法 不 同\n重 写 方 法 的 返 回 类 型 可 以 是 被 重 写 方 法 返 回 类 型 的 子 类 型\n0\n重 写 方 法 的 访 问 权 限 可 以 比 被 重 写 方 氵 去 更 严 格\n重写方法必须用@Ove rri d e 注 解 标 注\n《 ch05-inheritance-poIymorphism 》\n_ 29 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 48 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "重写方法的参数列表可以与被重写方法不同"
      },
      {
        "value": "B",
        "text": "重写方法的返回类型可以是被重写方法返回类型的子类型"
      },
      {
        "value": "C",
        "text": "重写方法的访问权限可以比被重写方法更严格"
      },
      {
        "value": "D",
        "text": "重写方法必须用 @Override 注解标注"
      }
    ],
    "multiple": false,
    "stem": "48. [单选] 下列关于方法重写的说法，正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q48",
    "referenceLabel": "查看对应复习题第 48 题讲解",
    "displayAnswer": "对应复习题文件答案：48. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-43",
    "source": "课件原题 课5",
    "number": "30",
    "kind": "课件原题",
    "slideName": "课5__030",
    "question": "课5.pdf 第 30 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-043.jpg",
    "searchText": "\n单 选 题\n1 分\n2 ． 关 于 super 关 键 字 ， 下 列 说 氵 去 正 确 的 是 （ ） 。\n0\n0\n0\nsu per() 可 以 出 现 在 构 造 器 的 任 意 亻 立 置\n静 态 方 法 中 可 以 使 用 super 关 键 字\nsu per 方 法 名 0 总 是 从 直 接 父 类 开 始 向 上 查 找 方 法 实 现\n若 子 类 构 造 器 中 既 无 super() 又 无 this() ， 则 父 类 无 参 构 造 器 不 会 被 调 用\n《 ch05-inheritance-poIymorphism 》\n_ 30 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 49 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "super() 可以出现在构造器的任意位置"
      },
      {
        "value": "B",
        "text": "静态方法中可以使用 super 关键字"
      },
      {
        "value": "C",
        "text": "super.方法名() 总是从直接父类开始向上查找方法实现"
      },
      {
        "value": "D",
        "text": "若子类构造器中既无 super() 又无 this()，则父类无参构造\n器不会被调用"
      }
    ],
    "multiple": false,
    "stem": "49. [单选] 关于 super 关键字，下列说法正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q49",
    "referenceLabel": "查看对应复习题第 49 题讲解",
    "displayAnswer": "对应复习题文件答案：49. C；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-44",
    "source": "课件原题 课5",
    "number": "31",
    "kind": "课件原题",
    "slideName": "课5__031",
    "question": "课5.pdf 第 31 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-044.jpg",
    "searchText": "\n单 选 题\n1 分\n3 ． 子 类 构 造 器 中 ， 如 果 没 有 显 式 写 super() 或 this(), 则 （ ） 。\n0\n0\n编 译 器 自 动 插 入 super()\n编 译 器 自 动 插 入 this()\n父 类 构 造 器 不 会 被 调 用\n编 译 一 定 报 错\n《 ch05-inheritance-poIymorphism 》\n_ 31 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 50 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "编译器自动插入 super()"
      },
      {
        "value": "B",
        "text": "编译器自动插入 this()"
      },
      {
        "value": "C",
        "text": "父类构造器不会被调用"
      },
      {
        "value": "D",
        "text": "编译一定报错"
      }
    ],
    "multiple": false,
    "stem": "50. [单选] 子类构造器中，如果没有显式写 super() 或 this\n()，则（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-01-50.html#q50",
    "referenceLabel": "查看对应复习题第 50 题讲解",
    "displayAnswer": "对应复习题文件答案：50. A；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-45",
    "source": "课件原题 课5",
    "number": "32",
    "kind": "课件原题",
    "slideName": "课5__032",
    "question": "课5.pdf 第 32 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-045.jpg",
    "searchText": "\n单 选 题\n1 分\n4 ． 关 于 方 法 重 写 ， 下 列 说 法 钅 吴 的 是 0 。\n0\n0\n方 法 签 名 必 须 相 同\n访 问 权 限 不 能 变 得 更 严 格\n返 回 类 型 必 须 完 全 相 同 ， 不 能 是 子 类 型\n抛 出 的 受 检 异 常 不 能 更 宽\n《 ch05-inheritance-poIymorphism 》\n_ 32 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 51 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "方法签名必须相同"
      },
      {
        "value": "B",
        "text": "访问权限不能变得更严格"
      },
      {
        "value": "C",
        "text": "返回类型必须完全相同，不能是子类型"
      },
      {
        "value": "D",
        "text": "抛出的受检异常不能更宽"
      }
    ],
    "multiple": false,
    "stem": "51. [单选] 关于方法重写，下列说法错误的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q51",
    "referenceLabel": "查看对应复习题第 51 题讲解",
    "displayAnswer": "对应复习题文件答案：51. C；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-46",
    "source": "课件原题 课5",
    "number": "40",
    "kind": "课件原题",
    "slideName": "课5__040",
    "question": "课5.pdf 第 40 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-046.jpg",
    "searchText": "\n填 空 题\n2 分\njava 语 言 中 ， 用 于 判 断 某 个 对 象 是 否 是 某 个 类\n的 实 例 的 运 算 符 是 [ 填 空 1 ]\n《 ch05-inheritance-poIymorphism 》\n_ 40 / 40 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 52 题，课件原图可能标记答案。",
    "stem": "52. [填空] Java 语言中，用于判断某个对象是否是某个类\n的实例的运算符是 ______。",
    "multiple": false,
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q52",
    "referenceLabel": "查看对应复习题第 52 题讲解",
    "displayAnswer": "对应复习题文件答案：52. instanceof；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-47",
    "source": "课件原题 课6",
    "number": "9",
    "kind": "课件原题",
    "slideName": "课6__009",
    "question": "课6.pdf 第 9 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-047.jpg",
    "searchText": "\n单 选 题\n1 分\n1 ． 实 现 接 口 中 的 方 法 时 ， 访 问 权 限 必 须 （ ） 。\n可 以 写 成 private\n可 以 写 成 protected\n0\n0\n至 少 为 public\n必 须 写 成 default\n《 ch06-interfaces-lambda-stream 》\n_ 9 / 28 页 -\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 67 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "可以写成 private"
      },
      {
        "value": "B",
        "text": "可以写成 protected"
      },
      {
        "value": "C",
        "text": "至少为 public"
      },
      {
        "value": "D",
        "text": "必须写成 default"
      }
    ],
    "multiple": false,
    "stem": "67. [单选] 实现接口中的方法时，访问权限必须（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q67",
    "referenceLabel": "查看对应复习题第 67 题讲解",
    "displayAnswer": "对应复习题文件答案：67. C；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-48",
    "source": "课件原题 课6",
    "number": "10",
    "kind": "课件原题",
    "slideName": "课6__010",
    "question": "课6.pdf 第 10 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-048.jpg",
    "searchText": "\n单 选 题\n1 分\n2 ． 关 于 接 口 中 的 default 方 法 ， 下 列 说 氵 去 正 确 的 是 0 。\n0\n实 现 类 必 须 重 写 default 方 法\n实 现 类 可 以 直 接 继 承 default 方 法 ， 也 可 以 重 写\ndefault 方 法 不 能 有 方 法 体\ndefault 方 法 只 能 是 静 态 方 法\n《 ch06-interfaces-lambda-stream 》\n_ 10 / 28 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 68 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "实现类必须重写 default 方法"
      },
      {
        "value": "B",
        "text": "实现类可以直接继承 default 方法，也可以重写"
      },
      {
        "value": "C",
        "text": "default 方法不能有方法体"
      },
      {
        "value": "D",
        "text": "default 方法只能是静态方法"
      }
    ],
    "multiple": false,
    "stem": "68. [单选] 关于接口中的 default 方法，下列说法正确的是\n（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q68",
    "referenceLabel": "查看对应复习题第 68 题讲解",
    "displayAnswer": "对应复习题文件答案：68. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-49",
    "source": "课件原题 课6",
    "number": "11",
    "kind": "课件原题",
    "slideName": "课6__011",
    "question": "课6.pdf 第 11 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-049.jpg",
    "searchText": "\n单 选 题\n1 分\n3 ． 下 列 接 口 定 义 正 确 的 是 0 。\n0\n0\ninterface Flyable { void fly(); }\nclass FIyabIe { void fly(); }\ninterface Flyable { void fl y 0 { } } 且 没 有 default/static\ninterface FIyabIe { private void fly(); }\n《 ch06-interfaces-lambda-stream 》\n_ 11 / 28 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 69 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "interface Flyable { void fly(); }"
      },
      {
        "value": "B",
        "text": "class Flyable { void fly(); }"
      },
      {
        "value": "C",
        "text": "interface Flyable { void fly() {} }，且没有 default/static"
      },
      {
        "value": "D",
        "text": "interface Flyable { private void fly(); }"
      }
    ],
    "multiple": false,
    "stem": "69. [单选] 下列接口定义正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q69",
    "referenceLabel": "查看对应复习题第 69 题讲解",
    "displayAnswer": "对应复习题文件答案：69. A；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-50",
    "source": "课件原题 课6",
    "number": "13",
    "kind": "课件原题",
    "slideName": "课6__013",
    "question": "课6.pdf 第 13 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-050.jpg",
    "searchText": "\n单 选 题\n1 分\n定 义 interface Shape { double area(); double perimeter(); },\n下 列 类 声 明 正 确 的 是 （ ） 。\n0\nclass CircIe implements Shape { }\nclass Circle implements Shape { public double a rea 0 { “ } public\ndouble perimeter(){...} }\nclass CircIe extends Shape { }\ninterface CircIe implements Shape { }\n《 ch06-interfaces-lambda-stream 》\n_ 13 / 28 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 70 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "class Circle implements Shape {}"
      },
      {
        "value": "B",
        "text": "class Circle implements Shape { public double area(){...} public double perimeter(){...} }"
      },
      {
        "value": "C",
        "text": "class Circle extends Shape {}"
      },
      {
        "value": "D",
        "text": "interface Circle implements Shape {}"
      }
    ],
    "multiple": false,
    "stem": "70. [单选] 定义 interface Shape { double area();\ndouble perimeter(); }，下列类声明正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q70",
    "referenceLabel": "查看对应复习题第 70 题讲解",
    "displayAnswer": "对应复习题文件答案：70. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-51",
    "source": "课件原题 课6",
    "number": "17",
    "kind": "课件原题",
    "slideName": "课6__017",
    "question": "课6.pdf 第 17 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-051.jpg",
    "searchText": "\n单 选 题\n1 分\n1 ． 接 口 中 定 义 的 成 员 变 量 默 认 修 饰 符 是 0 。\nprivate static final\n0\npublic static final\nprotected final\npublic abstract\n《 ch06-interfaces-lambda-stream 》\n_ 17 / 28 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 71 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "private static final"
      },
      {
        "value": "B",
        "text": "public static final"
      },
      {
        "value": "C",
        "text": "protected final"
      },
      {
        "value": "D",
        "text": "public abstract"
      }
    ],
    "multiple": false,
    "stem": "71. [单选] 接口中定义的成员变量默认修饰符是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q71",
    "referenceLabel": "查看对应复习题第 71 题讲解",
    "displayAnswer": "对应复习题文件答案：71. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-52",
    "source": "课件原题 课6",
    "number": "18",
    "kind": "课件原题",
    "slideName": "课6__018",
    "question": "课6.pdf 第 18 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-052.jpg",
    "searchText": "\n单 选 题\n1 分\n2 ． 接 口 中 定 义 的 方 法 默 认 修 饰 符 是 0 。\n0\npublic static final\npublic abstract\nprivate abstract\nprotected abstract\n《 ch06-interfaces-lambda-stream 》\n_ 18 / 28 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 72 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "public static final"
      },
      {
        "value": "B",
        "text": "public abstract"
      },
      {
        "value": "C",
        "text": "private abstract"
      },
      {
        "value": "D",
        "text": "protected abstract"
      }
    ],
    "multiple": false,
    "stem": "72. [单选] 接口中定义的方法默认修饰符是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q72",
    "referenceLabel": "查看对应复习题第 72 题讲解",
    "displayAnswer": "对应复习题文件答案：72. B（普通抽象方法）；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-53",
    "source": "课件原题 课6",
    "number": "19",
    "kind": "课件原题",
    "slideName": "课6__019",
    "question": "课6.pdf 第 19 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-053.jpg",
    "searchText": "\n单 选 题\n1 分\n3 ． 关 于 接 口 扩 展 ， 下 列 说 法 正 确 的 是 0 。\n0\n接 口 只 能 extends 一 个 接 口\n接 口 可 以 extends 多 个 接 口\n接 口 可 以 implements 多 个 接 口\n接 口 可 以 extends 一 个 类\n《 ch06-interfaces-lambda-stream 》\n_ 19 / 28 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 73 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "接口只能 extends 一个接口"
      },
      {
        "value": "B",
        "text": "接口可以 extends 多个接口"
      },
      {
        "value": "C",
        "text": "接口可以 implements 多个接口"
      },
      {
        "value": "D",
        "text": "接口可以 extends 一个类"
      }
    ],
    "multiple": false,
    "stem": "73. [单选] 关于接口扩展，下列说法正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q73",
    "referenceLabel": "查看对应复习题第 73 题讲解",
    "displayAnswer": "对应复习题文件答案：73. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-54",
    "source": "课件原题 课6",
    "number": "20",
    "kind": "课件原题",
    "slideName": "课6__020",
    "question": "课6.pdf 第 20 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-054.jpg",
    "searchText": "\n单 选 题\n1 分\n4 ． 接 口 类 型 的 表 达 式 可 以 赋 给 Object 类 型 的 变 量 ， 原 因 是 0 。\n接 口 默 认 继 承 Object\n接 口 实 现 类 的 对 象 一 定 属 于 某 个 类 ， 而 所 有 类 都 继 承 Object\n接 口 就 是 ObJect 的 子 接 口\n0\n编 译 器 自 动 装 箱\n《 ch06-interfaces-lambda-stream 》\n_ 20 / 28 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 74 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "接口默认继承 Object"
      },
      {
        "value": "B",
        "text": "接口实现类的对象一定属于某个类，而所有类都继承\n Object"
      },
      {
        "value": "C",
        "text": "接口就是 Object 的子接口"
      },
      {
        "value": "D",
        "text": "编译器自动装箱"
      }
    ],
    "multiple": false,
    "stem": "74. [单选] 接口类型的表达式可以赋给 Object 类型的变\n量，原因是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q74",
    "referenceLabel": "查看对应复习题第 74 题讲解",
    "displayAnswer": "对应复习题文件答案：74. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-55",
    "source": "课件原题 课6",
    "number": "24",
    "kind": "课件原题",
    "slideName": "课6__024",
    "question": "课6.pdf 第 24 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-055.jpg",
    "searchText": "\n单 选 题\n1 分\n若 接 口 × 和 接 口 Y 都 定 义 了 常 量 i ntva l, 类 Z 同 时 实 现 X 、 丫 则 访 问\nval 时 0。\n0\n直 接 写 va | 即 可\n必 须 用 × ． va | 或 Y · va 丨 限 定\n编 译 器 自 动 选 择 X ， va |\n编 译 器 自 动 选 择 Y.va |\n《 ch06-interfaces-lambda-stream 》\n_ 24 / 28 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 75 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "直接写 val 即可"
      },
      {
        "value": "B",
        "text": "必须用 X.val 或 Y.val 限定"
      },
      {
        "value": "C",
        "text": "编译器自动选择 X.val"
      },
      {
        "value": "D",
        "text": "编译器自动选择 Y.val"
      }
    ],
    "multiple": false,
    "stem": "75. [单选] 若接口 X 和接口 Y 都定义了常量 int val，类 Z\n同时实现 X、Y，则访问 val 时（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q75",
    "referenceLabel": "查看对应复习题第 75 题讲解",
    "displayAnswer": "对应复习题文件答案：75. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-56",
    "source": "课件原题 课6",
    "number": "25",
    "kind": "课件原题",
    "slideName": "课6__025",
    "question": "课6.pdf 第 25 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-056.jpg",
    "searchText": "\n单 选 题\n1 分\n2 ． 两 个 接 口 中 若 存 在 方 法 名 相 同 但 参 数 列 表 不 同 的 方 法 ， 类 实 现 这\n两 个 接 口 时 0 。\n0\n只 能 实 现 其 中 一 个\n需 要 分 另 刂 实 现 这 两 个 不 同 签 名 的 方 法\n编 译 一 定 报 错\n只 实 现 无 参 方 法 即 可\n《 ch06-interfaces-lambda-stream 》\n_ 25 / 28 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 76 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "只能实现其中一个"
      },
      {
        "value": "B",
        "text": "需要分别实现这两个不同签名的方法"
      },
      {
        "value": "C",
        "text": "编译一定报错"
      },
      {
        "value": "D",
        "text": "只实现无参方法即可"
      }
    ],
    "multiple": false,
    "stem": "76. [单选] 两个接口中若存在方法名相同但参数列表不同的\n方法，类实现这两个接口时（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q76",
    "referenceLabel": "查看对应复习题第 76 题讲解",
    "displayAnswer": "对应复习题文件答案：76. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-57",
    "source": "课件原题 课6",
    "number": "26",
    "kind": "课件原题",
    "slideName": "课6__026",
    "question": "课6.pdf 第 26 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-057.jpg",
    "searchText": "\n单 选 题\n1 分\n3 ． 接 口 X 中 方 法 声 明 为 void setu p() th rows SomeException;, 接\n口 Y 中 声 明 为 void setup();, 类 Z 同 时 实 现 × 、 Y, 则 Z 中 实 现\nsetup() 时 （ ） 。\n必 须 声 明 抛 出 SomeException\n可 以 不 声 明 抛 出 SomeException\n必 须 声 明 抛 出 Exception\n0\n不 能 实 现 该 方 法\n《 ch06-interfaces-lambda-stream 》\n_ 26 / 28 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 77 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "必须声明抛出 SomeException"
      },
      {
        "value": "B",
        "text": "可以不声明抛出 SomeException"
      },
      {
        "value": "C",
        "text": "必须声明抛出 Exception"
      },
      {
        "value": "D",
        "text": "不能实现该方法"
      }
    ],
    "multiple": false,
    "stem": "77. [单选] 接口 X 中方法声明为 void setup() throws\nSomeException;，接口 Y 中声明为 void setup();，类 Z\n同时实现 X、Y，则 Z 中实现 setup() 时（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q77",
    "referenceLabel": "查看对应复习题第 77 题讲解",
    "displayAnswer": "对应复习题文件答案：77. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-58",
    "source": "课件原题 课6",
    "number": "27",
    "kind": "课件原题",
    "slideName": "课6__027",
    "question": "课6.pdf 第 27 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-058.jpg",
    "searchText": "\n单 选 题\n1 分\n4 ． 关 于 接 口 的 多 重 继 承 ， 下 列 说 氵 去 正 确 的 是 0 。\n接 口 只 能 继 承 一 个 接 口\n接 口 可 以 继 承 多 个 接 口\n0\n类 可 以 继 承 多 个 类\n接 口 可 以 继 承 类\n《 ch06-interfaces-lambda-stream 》\n_ 27 / 28 页 _\n\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 78 题，课件原图可能标记答案。",
    "options": [
      {
        "value": "A",
        "text": "接口只能继承一个接口"
      },
      {
        "value": "B",
        "text": "接口可以继承多个接口"
      },
      {
        "value": "C",
        "text": "类可以继承多个类"
      },
      {
        "value": "D",
        "text": "接口可以继承类"
      }
    ],
    "multiple": false,
    "stem": "78. [单选] 关于接口的多重继承，下列说法正确的是（ ）。",
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q78",
    "referenceLabel": "查看对应复习题第 78 题讲解",
    "displayAnswer": "对应复习题文件答案：78. B；课件原图与整理文本请自行核对。"
  },
  {
    "id": "slide-59",
    "source": "课件原题 课6",
    "number": "28",
    "kind": "课件原题",
    "slideName": "课6__028",
    "question": "课6.pdf 第 28 页：请查看下方课件原图。原图可能已经标记答案。",
    "image": "slides/slide-059.jpg",
    "searchText": "\n填 空 题\n3 分\n填 入 “ 是 ” 或 者 “ 否 ”\n实 现 接 口 的 类 是 否 可 有 非 静 态 域 ， 是 否 可 有\n静 态 方 法 。 （ [ 填 空 1 ] ）\n一 个 类 实 现 了 某 个 接 口 ， 那 么 该 类 是 否 实 现\n了 它 的 所 有 超 接 口 。 （ [ 填 空 2 ] ）\n一 个 类 实 现 了 某 个 接 口 ， 那 么 是 否 该 类 的 所\n有 子 类 也 实 现 了 此 接 口 。 （ [ 填 空 3 ] ）\n《 ch06-interfaces-lambda-stream 》\n_ 28 / 28 页 _\n",
    "answer": "",
    "explanation": "这道课件题的逐项讲解尚未完成。可以先查找“100道复习题”中相应题目并核对原图，避免直接依赖 OCR。",
    "origin": "课件原题；文字对应 100 题第 79 题，课件原图可能标记答案。",
    "stem": "79. [填空] 填入“是”或者“否”。\n（1）实现接口的类是否可有非静态域，是否可有静态方\n法。（______）\n（2）一个类实现了某个接口，那么该类是否实现了它的所\n有超接口。（______）\n（3）一个类实现了某个接口，那么是否该类的所有子类也\n实现了此接口。（______）",
    "multiple": false,
    "imageInitiallyHidden": true,
    "reference": "资料/review-51-100.html#q79",
    "referenceLabel": "查看对应复习题第 79 题讲解",
    "displayAnswer": "对应复习题文件答案：79. （1）是；（2）是；（3）是；课件原图与整理文本请自行核对。"
  }
];
