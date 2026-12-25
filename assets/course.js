window.STUDY_DATA = {
  "chapters": [
    {
      "id": 1,
      "title": "Nhập môn công nghệ phần mềm",
      "english": "Introduction",
      "summary": "Một sản phẩm phần mềm gồm những gì? Cùng tìm hiểu cách đánh giá chất lượng và trách nhiệm của người làm phần mềm.",
      "lessons": [
        {
          "id": "1.1",
          "title": "Phần mềm gồm những gì?",
          "minutes": 10,
          "objectives": [
            "Nêu những thứ cần bàn giao cùng với chương trình",
            "Phân biệt công nghệ phần mềm, khoa học máy tính và kỹ thuật hệ thống"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Khi cài một ứng dụng, bạn thường cần cả chương trình, tệp cấu hình và hướng dẫn sử dụng. Những phần đó hợp thành **sản phẩm phần mềm**. Tài liệu mô tả yêu cầu cũng giúp nhóm hiểu cần xây dựng và bảo trì những gì. **Công nghệ phần mềm (software engineering)** bao quát quá trình từ tìm hiểu nhu cầu, thiết kế và lập trình đến kiểm thử, bàn giao và bảo trì. Trong suốt quá trình này, nhóm phải cân nhắc thời gian, ngân sách, công cụ và cách tổ chức công việc."
            },
            {
              "type": "table",
              "headers": [
                "Khái niệm",
                "Trọng tâm",
                "Ví dụ"
              ],
              "rows": [
                [
                  "Software engineering",
                  "Tạo, bàn giao và duy trì phần mềm có chất lượng",
                  "Nhóm xây hệ thống đặt lịch khám"
                ],
                [
                  "Computer science",
                  "Lý thuyết và nền tảng tính toán",
                  "Nghiên cứu cấu trúc dữ liệu"
                ],
                [
                  "Systems engineering",
                  "Toàn bộ hệ thống gồm phần cứng, phần mềm và quy trình",
                  "Thiết kế hệ thống điều khiển nhà máy"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Thư viện nhận được gì khi nhóm bàn giao phần mềm?",
              "text": "Nhóm đã viết xong ứng dụng quản lý thư viện. Trên máy của nhóm, chương trình chạy tốt. Nhưng ở thư viện, nhân viên chưa biết cách cài đặt và kết nối cơ sở dữ liệu. Vì thế, nhóm còn phải bàn giao cả tệp cấu hình và tài liệu hướng dẫn."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Khi đề hỏi phần mềm gồm những gì, hãy nghĩ đến cả chương trình và tài liệu đi kèm. Khi đề hỏi phạm vi công nghệ phần mềm, hãy xét cả quá trình tạo ra và duy trì sản phẩm."
            }
          ],
          "sources": [
            {
              "path": "Slide-24.pdf",
              "page": 3,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            },
            {
              "path": "Slide-24.pdf",
              "page": 4,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            },
            {
              "path": "Slide-24.pdf",
              "page": 8,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            }
          ],
          "checks": [
            {
              "stem": "Phần mềm bao gồm những gì?",
              "options": [
                "Chỉ mã nguồn",
                "Chỉ chương trình thực thi",
                "Chỉ thuật toán",
                "Chương trình và tài liệu liên quan"
              ],
              "answer": 3,
              "explanation": "Để sử dụng và bảo trì chương trình, người nhận còn cần tài liệu như hướng dẫn cài đặt, hướng dẫn sử dụng và bản mô tả yêu cầu.",
              "id": "1.1-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 3,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            },
            {
              "stem": "Công nghệ phần mềm bao gồm những công việc nào?",
              "options": [
                "Chỉ chứng minh định lý",
                "Chỉ chọn phần cứng",
                "Toàn bộ quá trình xây dựng và duy trì phần mềm",
                "Chỉ gõ mã chương trình"
              ],
              "answer": 2,
              "explanation": "Công việc bắt đầu từ lúc tìm hiểu nhu cầu và tiếp tục qua thiết kế, lập trình, kiểm thử, bàn giao và bảo trì.",
              "id": "1.1-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 3,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            },
            {
              "stem": "Ngành nào bao quát cả phần cứng, phần mềm và quy trình?",
              "options": [
                "Thiết kế giao diện",
                "Systems engineering",
                "Chỉ lập trình",
                "Software testing"
              ],
              "answer": 1,
              "explanation": "Kỹ thuật hệ thống (systems engineering) xem xét cách phần cứng, phần mềm và quy trình làm việc phối hợp với nhau.",
              "id": "1.1-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 3,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            },
            {
              "stem": "Khi chọn giải pháp kỹ thuật cho một dự án, nhóm cần cân nhắc điều gì?",
              "options": [
                "Yêu cầu của dự án, chi phí và khả năng của tổ chức",
                "Chỉ ngôn ngữ đang thích",
                "Chỉ số dòng mã",
                "Chỉ tốc độ viết"
              ],
              "answer": 0,
              "explanation": "Một giải pháp phù hợp phải đáp ứng nhu cầu và có thể thực hiện với thời gian, ngân sách và nhân lực hiện có.",
              "id": "1.1-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 3,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            }
          ]
        },
        {
          "id": "1.2",
          "title": "Sản phẩm, chất lượng và chi phí",
          "minutes": 10,
          "objectives": [
            "Xác định ai quyết định yêu cầu của sản phẩm đại trà và sản phẩm đặt hàng",
            "Nhận ra vấn đề về chất lượng qua biểu hiện của phần mềm"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Muốn phân biệt hai loại sản phẩm, hãy hỏi ai có quyền quyết định các tính năng. Với sản phẩm **đại trà (generic product)**, nhà phát triển quyết định dựa trên nhu cầu thị trường và góp ý của người dùng, bộ phận tiếp thị và hỗ trợ. Với sản phẩm **đặt hàng (customized product)**, khách hàng cụ thể quyết định yêu cầu. Dù thuộc loại nào, phần mềm cũng cần làm đúng việc và đáp ứng các tiêu chí chất lượng dưới đây."
            },
            {
              "type": "table",
              "headers": [
                "Thuộc tính",
                "Ý nghĩa"
              ],
              "rows": [
                [
                  "Maintainability",
                  "Dễ sửa và thích nghi khi nhu cầu thay đổi"
                ],
                [
                  "Dependability and security",
                  "Đáng tin cậy và bảo vệ dữ liệu, tài sản"
                ],
                [
                  "Efficiency",
                  "Dùng thời gian xử lý, bộ nhớ và tài nguyên hợp lý"
                ],
                [
                  "Acceptability / usability",
                  "Phù hợp người sử dụng, dễ hiểu và thao tác"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Cùng là ứng dụng đặt lịch, lỗi nằm ở đâu?",
              "text": "Nếu phải chờ lâu mới thấy lịch trống, hãy xem lại hiệu năng (efficiency). Nếu lịch đã xác nhận lại biến mất, vấn đề nằm ở độ tin cậy (dependability). Nếu người dùng tìm mãi không thấy nút đặt lịch, cần xem lại tính dễ sử dụng (usability)."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Một sản phẩm có thể được dùng nhiều năm. Vì thế, tổng chi phí sửa lỗi, bảo trì và bổ sung tính năng thường vượt chi phí xây dựng phiên bản đầu tiên."
            }
          ],
          "sources": [
            {
              "path": "Slide-24.pdf",
              "page": 5,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            },
            {
              "path": "Slide-24.pdf",
              "page": 6,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            },
            {
              "path": "Slide-24.pdf",
              "page": 7,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            },
            {
              "path": "Slide-24.pdf",
              "page": 20,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            }
          ],
          "checks": [
            {
              "stem": "Ai quyết định các yêu cầu của sản phẩm đại trà (generic product)?",
              "options": [
                "Mọi khách hàng đều có quyền quyết định riêng",
                "Nhà sản xuất CPU",
                "Chỉ người kiểm thử",
                "Nhà phát triển sản phẩm"
              ],
              "answer": 3,
              "explanation": "Nhà phát triển tiếp nhận ý kiến từ nhiều người dùng và quyết định tính năng nào phù hợp với thị trường chung.",
              "id": "1.2-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 5,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            },
            {
              "stem": "Dễ điều chỉnh phần mềm khi nghiệp vụ thay đổi là thuộc tính nào?",
              "options": [
                "Compilation",
                "Screen resolution",
                "Maintainability",
                "Port number"
              ],
              "answer": 2,
              "explanation": "Maintainability liên quan khả năng thay đổi và bảo trì.",
              "id": "1.2-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 5,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            },
            {
              "stem": "Việc ứng dụng dùng quá nhiều bộ nhớ RAM liên quan trực tiếp đến thuộc tính nào?",
              "options": [
                "Số thành viên nhóm",
                "Efficiency",
                "Tên sản phẩm",
                "Loại hợp đồng"
              ],
              "answer": 1,
              "explanation": "Hiệu quả sử dụng tài nguyên (efficiency) bao gồm cả thời gian xử lý và lượng bộ nhớ cần để chạy ứng dụng.",
              "id": "1.2-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 5,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            },
            {
              "stem": "Nhận định nào thường đúng về chi phí trong suốt vòng đời phần mềm?",
              "options": [
                "Chi phí bảo trì thường vượt chi phí phát triển ban đầu",
                "Bảo trì luôn miễn phí",
                "Tất cả chi phí kết thúc lúc bàn giao",
                "Mã ngắn thì chắc chắn rẻ"
              ],
              "answer": 0,
              "explanation": "Một hệ thống có thể phải sửa lỗi và bổ sung tính năng trong nhiều năm sau khi bàn giao.",
              "id": "1.2-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 5,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            }
          ]
        },
        {
          "id": "1.3",
          "title": "Bốn hoạt động chính trong quá trình phát triển phần mềm",
          "minutes": 10,
          "objectives": [
            "Xếp công việc vào bốn nhóm từ đặc tả đến tiến hóa",
            "Giải thích vì sao mỗi loại hệ thống cần cách phát triển riêng"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Mọi quy trình phần mềm đều chứa đặc tả (specification), phát triển (development), thẩm định (validation) và tiến hóa (evolution). Các hoạt động có thể xen kẽ hoặc chia giai đoạn. Không có một bộ kỹ thuật phù hợp cho mọi loại hệ thống. Phần mềm nhúng, xử lý giao dịch, mô phỏng và giải trí có bối cảnh sử dụng và yêu cầu khác nhau."
            },
            {
              "type": "table",
              "headers": [
                "Hoạt động",
                "Câu hỏi chính"
              ],
              "rows": [
                [
                  "Specification",
                  "Cần những dịch vụ và ràng buộc nào?"
                ],
                [
                  "Development",
                  "Thiết kế và hiện thực hệ thống ra sao?"
                ],
                [
                  "Validation",
                  "Hệ thống có đáp ứng yêu cầu thực sự không?"
                ],
                [
                  "Evolution",
                  "Điều chỉnh hệ thống khi nhu cầu thay đổi thế nào?"
                ]
              ]
            },
            {
              "type": "bullets",
              "items": [
                "Một ứng dụng có thể phải chạy trên nhiều thiết bị và nền tảng khác nhau. Đó là tính không đồng nhất (heterogeneity).",
                "Khi cách kinh doanh và thói quen của người dùng thay đổi, phần mềm cũng phải đáp ứng những yêu cầu mới.",
                "Để người dùng tin tưởng, nhóm cần bảo vệ hệ thống và dữ liệu của họ (security and trust)."
              ]
            },
            {
              "type": "example",
              "title": "Từ quy tắc đặt lịch đến tính năng mới",
              "text": "Nhóm hỏi phòng khám về quy tắc đặt hẹn (đặc tả), thiết kế và viết chương trình (phát triển), rồi mời lễ tân dùng thử để xem có đáp ứng đúng nhu cầu hay không (thẩm định). Sau khi đưa vào sử dụng, nhóm bổ sung chức năng đặt lịch từ xa (tiến hóa)."
            }
          ],
          "sources": [
            {
              "path": "Slide-24.pdf",
              "page": 10,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            },
            {
              "path": "Slide-24.pdf",
              "page": 11,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            },
            {
              "path": "Slide-24.pdf",
              "page": 12,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            },
            {
              "path": "Slide-24.pdf",
              "page": 13,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            }
          ],
          "checks": [
            {
              "stem": "Xác định các dịch vụ hệ thống phải cung cấp thuộc hoạt động nào?",
              "options": [
                "Evolution",
                "Compilation",
                "Deployment duy nhất",
                "Specification"
              ],
              "answer": 3,
              "explanation": "Đặc tả xác định dịch vụ và các ràng buộc.",
              "id": "1.3-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 10,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            },
            {
              "stem": "Điều chỉnh hệ thống đang dùng để đáp ứng nghiệp vụ mới thuộc hoạt động nào?",
              "options": [
                "Chỉ thiết kế CPU",
                "Không thuộc công nghệ phần mềm",
                "Evolution",
                "Chỉ specification ban đầu"
              ],
              "answer": 2,
              "explanation": "Khi nhu cầu thay đổi, phần mềm đang hoạt động cũng cần được cập nhật. Đó là quá trình tiến hóa (evolution).",
              "id": "1.3-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 10,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            },
            {
              "stem": "Heterogeneity thường chỉ điều gì?",
              "options": [
                "Chỉ một người sử dụng",
                "Sự đa dạng thiết bị và nền tảng",
                "Mọi máy giống nhau",
                "Chỉ số lỗi bằng không"
              ],
              "answer": 1,
              "explanation": "Slide đề cập hệ thống phân tán hoạt động trên nhiều loại thiết bị.",
              "id": "1.3-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 10,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            },
            {
              "stem": "Chọn quy trình và công cụ nên căn cứ vào đâu?",
              "options": [
                "Đặc điểm hệ thống và bối cảnh dự án",
                "Một quy trình duy nhất cho tất cả",
                "Chỉ số lượng biểu tượng giao diện",
                "Tên công ty"
              ],
              "answer": 0,
              "explanation": "Tính đa dạng hệ thống đòi hỏi phương pháp thích hợp từng bối cảnh.",
              "id": "1.3-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 10,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            }
          ]
        },
        {
          "id": "1.4",
          "title": "Đạo đức nghề nghiệp và làm việc nhóm",
          "minutes": 10,
          "objectives": [
            "Chọn cách xử lý khi tiến độ dự án xung đột với an toàn của người dùng",
            "Thống nhất cách phối hợp và ghi nhận đóng góp của từng thành viên"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Kỹ sư phần mềm có trách nhiệm với công chúng, khách hàng, tổ chức, đồng nghiệp và nghề nghiệp. Bộ quy tắc ACM/IEEE trong slide nhấn mạnh lợi ích công chúng, chất lượng sản phẩm, tính độc lập trong phán đoán, sự trung thực và học tập suốt đời. Đạo đức nghề nghiệp bao gồm cách xử lý thông tin và rủi ro, cùng việc ghi nhận đóng góp của người khác."
            },
            {
              "type": "bullets",
              "items": [
                "Công khai xung đột lợi ích và giới hạn năng lực khi chúng ảnh hưởng công việc.",
                "Tôn trọng quyền riêng tư, bảo mật thông tin và quyền sở hữu trí tuệ.",
                "Ước lượng dựa trên dữ liệu, tiếp nhận phê bình trung thực và sửa lỗi đã biết.",
                "Trong nhóm, thống nhất mục tiêu, trách nhiệm, lịch họp, kênh liên lạc và cách xác nhận thông tin."
              ]
            },
            {
              "type": "example",
              "title": "Phát hiện lỗi ngay trước ngày bàn giao",
              "text": "Bạn phát hiện ứng dụng có thể hiển thị nhầm hồ sơ bệnh nhân. Hãy ghi lại cách tái hiện lỗi, báo cho người phụ trách và cùng đánh giá rủi ro trước khi quyết định bàn giao. Che giấu lỗi để kịp hạn có thể gây hại cho bệnh nhân."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Một hành vi hợp pháp vẫn có thể cần đánh giá về đạo đức. Khi lợi ích xung đột, luôn xem xét ảnh hưởng đến công chúng và người bị tác động."
            }
          ],
          "sources": [
            {
              "path": "Slide-24.pdf",
              "page": 14,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            },
            {
              "path": "Slide-24.pdf",
              "page": 18,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            },
            {
              "path": "Slide-24.pdf",
              "page": 19,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            },
            {
              "path": "Slide-24.pdf",
              "page": 23,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            },
            {
              "path": "Slide-24.pdf",
              "page": 25,
              "label": "Chương 1 · Nhập môn công nghệ phần mềm"
            }
          ],
          "checks": [
            {
              "stem": "Khi phát hiện một lỗi có thể gây hại cho người dùng, bạn nên làm gì?",
              "options": [
                "Che giấu để kịp bàn giao",
                "Xóa nhật ký lỗi",
                "Đổ lỗi cho người dùng",
                "Thông báo có trách nhiệm và xử lý dựa trên bằng chứng"
              ],
              "answer": 3,
              "explanation": "Báo cáo đúng người phụ trách và cung cấp bằng chứng giúp nhóm đánh giá rủi ro, bảo vệ người dùng và xử lý lỗi kịp thời.",
              "id": "1.4-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 14,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            },
            {
              "stem": "Ghi nhận đúng đóng góp của đồng nghiệp thể hiện điều gì?",
              "options": [
                "Chỉ là việc của quản lý",
                "Không liên quan đạo đức",
                "Trung thực và tôn trọng sở hữu trí tuệ",
                "Làm giảm chất lượng"
              ],
              "answer": 2,
              "explanation": "Ghi rõ ai đã làm phần việc nào là cách tôn trọng công sức và quyền sở hữu trí tuệ của đồng nghiệp.",
              "id": "1.4-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 14,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            },
            {
              "stem": "Khi nhiệm vụ vượt năng lực hiện tại, nên làm gì?",
              "options": [
                "Bỏ qua kiểm tra",
                "Nêu rõ giới hạn và tìm hỗ trợ thích hợp",
                "Nhận mình là chuyên gia",
                "Giấu mọi khó khăn"
              ],
              "answer": 1,
              "explanation": "Quy tắc IEEE yêu cầu năng lực phù hợp hoặc công khai giới hạn liên quan.",
              "id": "1.4-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 14,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            },
            {
              "stem": "Thỏa thuận sớm kênh giao tiếp nhóm nhằm mục đích gì?",
              "options": [
                "Giúp phối hợp và theo dõi thông tin công việc",
                "Loại bỏ mọi cuộc trao đổi",
                "Đảm bảo mọi yêu cầu luôn đúng",
                "Thay thế hoàn toàn kiểm thử"
              ],
              "answer": 0,
              "explanation": "Slide tự học về nhóm yêu cầu thống nhất giao tiếp và xác nhận thông tin.",
              "id": "1.4-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-24.pdf",
                  "page": 14,
                  "label": "Chương 1 · Nhập môn công nghệ phần mềm"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 2,
      "title": "Quy trình phần mềm",
      "english": "Software Processes",
      "summary": "So sánh cách tổ chức dự án, từ lúc làm rõ yêu cầu đến khi bàn giao và cải tiến sản phẩm.",
      "lessons": [
        {
          "id": "2.1",
          "title": "Mô hình thác nước, phát triển từng phần và tái sử dụng",
          "minutes": 10,
          "objectives": [
            "So sánh Waterfall, Incremental và cách tích hợp phần mềm có sẵn",
            "Chọn mô hình phù hợp với mức độ ổn định của yêu cầu"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Quy trình phần mềm là cách nhóm tổ chức công việc để tạo ra sản phẩm. Mô hình quy trình mô tả những bước chính và mối liên hệ giữa chúng. **Waterfall** chia công việc thành các giai đoạn từ đặc tả, thiết kế, lập trình đến kiểm thử. **Incremental development** chia sản phẩm thành từng phần, mỗi phần đều có bước xác định yêu cầu, phát triển và thẩm định. **Integration and configuration** tận dụng các thành phần có sẵn bằng cách cấu hình và ghép chúng lại."
            },
            {
              "type": "table",
              "headers": [
                "Mô hình",
                "Điểm mạnh",
                "Điểm cần chú ý"
              ],
              "rows": [
                [
                  "Waterfall",
                  "Dễ lập kế hoạch và phối hợp nhiều nhóm khi yêu cầu ổn định",
                  "Thay đổi muộn gây nhiều công việc làm lại"
                ],
                [
                  "Incremental",
                  "Có chức năng hữu ích sớm và phản hồi nhanh",
                  "Cần giữ cấu trúc tốt, đầu tư refactoring"
                ],
                [
                  "Integration and configuration",
                  "Giảm phần tự phát triển, có thể giao nhanh",
                  "Phải thỏa hiệp yêu cầu, phụ thuộc tiến hóa thành phần"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Chọn cách làm cho hai dự án",
              "text": "Khi ban tổ chức chưa biết nên bố trí màn hình đăng ký sự kiện ra sao, nhóm có thể làm từng phần để người dùng thử và góp ý sớm. Với một hệ thống lớn đã có yêu cầu ổn định, các đơn vị tham gia có thể lập kế hoạch chi tiết theo từng giai đoạn."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Chia sản phẩm thành từng phần và lập kế hoạch là hai quyết định khác nhau. Nhóm có thể lên kế hoạch trước cho từng phần hoặc điều chỉnh sau mỗi vòng như trong Agile. Cả hai cách đều có thể dùng lại phần mềm có sẵn."
            }
          ],
          "sources": [
            {
              "path": "Slide-25.pdf",
              "page": 3,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 4,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 6,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 9,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 12,
              "label": "Chương 2 · Quy trình phần mềm"
            }
          ],
          "checks": [
            {
              "stem": "Waterfall phù hợp hơn khi nào?",
              "options": [
                "Không có khả năng lập kế hoạch",
                "Không cần kiểm thử",
                "Yêu cầu đã hiểu rõ và tương đối ổn định",
                "Mọi yêu cầu thay đổi hàng giờ"
              ],
              "answer": 2,
              "explanation": "Các giai đoạn phân tách tạo khó khăn cho thay đổi muộn.",
              "id": "2.1-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 3,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            },
            {
              "stem": "Incremental development có đặc điểm gì?",
              "options": [
                "Luôn đồng nghĩa Scrum",
                "Đặc tả, phát triển và thẩm định diễn ra xen kẽ",
                "Bắt buộc chỉ giao đúng một bản cuối",
                "Không có thiết kế"
              ],
              "answer": 1,
              "explanation": "Mỗi phần sản phẩm đều cần được làm rõ yêu cầu, xây dựng rồi kiểm tra. Nhóm lặp lại các việc đó khi phát triển phần tiếp theo.",
              "id": "2.1-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 3,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            },
            {
              "stem": "Nếu liên tục thêm tính năng mà không cải thiện cấu trúc mã, nhóm có thể gặp rủi ro gì?",
              "options": [
                "Cấu trúc hệ thống suy giảm",
                "Không còn cần tài liệu",
                "Mọi lỗi tự hết",
                "Không còn phụ thuộc"
              ],
              "answer": 0,
              "explanation": "Các đoạn mã trùng lặp và phụ thuộc chồng chéo khiến việc sửa đổi về sau ngày càng tốn công.",
              "id": "2.1-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 3,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            },
            {
              "stem": "COTS thường xuất hiện trong cách tiếp cận nào?",
              "options": [
                "Chỉ lập trình từ đầu",
                "Chỉ chứng minh hình thức",
                "Chỉ kiểm thử hộp trắng",
                "Integration and configuration"
              ],
              "answer": 3,
              "explanation": "COTS là phần mềm thương mại có sẵn có thể cấu hình và tích hợp.",
              "id": "2.1-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 3,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            }
          ]
        },
        {
          "id": "2.2",
          "title": "Các bước phát triển và tài liệu đi kèm",
          "minutes": 10,
          "objectives": [
            "Nhận diện tài liệu yêu cầu, thiết kế và kiểm thử qua tên viết tắt",
            "Phân biệt kiểm tra theo đặc tả (verification) với đánh giá theo nhu cầu thực tế (validation)"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Nhóm bắt đầu bằng việc làm rõ hệ thống cần làm gì và chịu những ràng buộc nào. Sau đó, nhóm thiết kế cấu trúc và viết mã hoặc cấu hình phần mềm có sẵn. Khi rà soát tài liệu và kiểm thử, nhóm cần trả lời hai câu hỏi khác nhau. **Verification** hỏi “Ta có làm đúng theo đặc tả không?”. **Validation** hỏi “Sản phẩm có giải quyết đúng vấn đề của khách hàng không?”. Hai hoạt động này thường được gọi chung là V&V."
            },
            {
              "type": "table",
              "headers": [
                "Tài liệu",
                "Vai trò"
              ],
              "rows": [
                [
                  "SRS",
                  "Đặc tả yêu cầu phần mềm"
                ],
                [
                  "SDD",
                  "Mô tả thiết kế"
                ],
                [
                  "STD",
                  "Tài liệu kiểm thử"
                ],
                [
                  "SCMP",
                  "Kế hoạch quản lý cấu hình"
                ],
                [
                  "SQAP / SVVP",
                  "Kế hoạch đảm bảo chất lượng / kế hoạch V&V"
                ],
                [
                  "SPMP / User manual",
                  "Kế hoạch quản lý dự án / hướng dẫn sử dụng"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Báo cáo đúng mẫu mà bác sĩ vẫn không dùng được",
              "text": "Đặc tả yêu cầu báo cáo số lượt khám mỗi tháng. Phần mềm tính đúng con số này nên đạt yêu cầu khi kiểm tra theo đặc tả. Nhưng bác sĩ cần số lượt khám theo ngày để xếp ca trực. Khi đối chiếu với nhu cầu thực tế, nhóm mới thấy báo cáo chưa hữu ích."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Kiểm thử (testing) cho biết chương trình sai ở tình huống nào. Gỡ lỗi (debugging) giúp tìm và sửa nguyên nhân. Rà soát (review) có thể bắt đầu ngay khi có tài liệu, trước cả khi có chương trình để chạy."
            }
          ],
          "sources": [
            {
              "path": "Slide-25.pdf",
              "page": 14,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 16,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 18,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 19,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 33,
              "label": "Chương 2 · Quy trình phần mềm"
            }
          ],
          "checks": [
            {
              "stem": "Tài liệu nào đặc tả yêu cầu?",
              "options": [
                "Mã thực thi",
                "Nhật ký máy in",
                "SRS",
                "SCMP"
              ],
              "answer": 2,
              "explanation": "Software Requirements Specification mô tả yêu cầu.",
              "id": "2.2-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 14,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            },
            {
              "stem": "Hoạt động nào kiểm tra xem hệ thống có làm đúng theo đặc tả?",
              "options": [
                "Chỉ mua COTS",
                "Verification",
                "Chỉ evolution",
                "Chỉ marketing"
              ],
              "answer": 1,
              "explanation": "Verification so sánh sản phẩm với những điều đã ghi trong tài liệu yêu cầu.",
              "id": "2.2-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 14,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            },
            {
              "stem": "Hoạt động nào đánh giá sản phẩm có đáp ứng nhu cầu thực tế của khách hàng?",
              "options": [
                "Validation",
                "Chỉ biên dịch",
                "Chỉ liên kết thư viện",
                "Đổi tên lớp"
              ],
              "answer": 0,
              "explanation": "Validation xem xét sản phẩm trong bối cảnh sử dụng. Làm đúng theo một đặc tả còn thiếu vẫn có thể khiến khách hàng không đạt được mục tiêu.",
              "id": "2.2-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 14,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            },
            {
              "stem": "Tìm vị trí gây lỗi rồi sửa mã là hoạt động nào?",
              "options": [
                "Chỉ test execution",
                "Chỉ elicitation",
                "Chỉ release planning",
                "Debugging"
              ],
              "answer": 3,
              "explanation": "Testing có thể phát hiện biểu hiện lỗi, debugging tìm và sửa nguyên nhân.",
              "id": "2.2-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 14,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            }
          ]
        },
        {
          "id": "2.3",
          "title": "Thử ý tưởng bằng bản mẫu và bàn giao từng phần",
          "minutes": 10,
          "objectives": [
            "Biết khi nào nên dùng bản mẫu (prototype) để làm rõ yêu cầu",
            "Phân biệt phát triển từng phần với bàn giao từng phần"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Khi nghiệp vụ hoặc công nghệ thay đổi, nhóm thường phải xem lại yêu cầu, cập nhật tài liệu, sửa mã và kiểm thử lại. Một **bản mẫu (prototype)** giúp nhóm thử ý tưởng trước khi đầu tư nhiều công sức. Người dùng có thể góp ý ngay về giao diện, quy trình thao tác hoặc một giả định mà nhóm chưa chắc chắn."
            },
            {
              "type": "bullets",
              "items": [
                "Phát triển từng phần (incremental development) tạo ra nhiều phiên bản trong quá trình xây dựng. Bàn giao từng phần (incremental delivery) đưa từng nhóm chức năng vào sử dụng thực tế.",
                "Nhóm ưu tiên tính năng quan trọng để người dùng có thể dùng thử sớm và góp ý khi vẫn còn thời gian điều chỉnh.",
                "Bản mẫu có thể thiếu một số chức năng hoặc chưa đáp ứng yêu cầu về hiệu năng. Muốn dùng nó làm sản phẩm thật, nhóm cần đánh giá lại kiến trúc và chất lượng."
              ]
            },
            {
              "type": "example",
              "title": "Từ bản mẫu đến lần bàn giao đầu tiên",
              "text": "Đầu tiên, lễ tân thử bấm trên một bản mô phỏng để góp ý về vị trí các nút. Sau đó, nhóm bàn giao phiên bản có thể đặt và hủy lịch thật. Ở lần bàn giao tiếp theo, nhóm bổ sung tính năng nhắc hẹn."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Nếu nhóm mới làm xong từng phần trong nội bộ, đó là phát triển từng phần. Khi người dùng nhận được từng phần và có thể dùng vào công việc thật, đó là bàn giao từng phần."
            }
          ],
          "sources": [
            {
              "path": "Slide-25.pdf",
              "page": 24,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 25,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 26,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 27,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 28,
              "label": "Chương 2 · Quy trình phần mềm"
            }
          ],
          "checks": [
            {
              "stem": "Mục tiêu chính của prototype là gì?",
              "options": [
                "Thay mọi hoạt động V&V",
                "Tăng số trang tài liệu",
                "Thử ý tưởng và làm rõ yêu cầu hoặc thiết kế",
                "Chứng minh không còn lỗi"
              ],
              "answer": 2,
              "explanation": "Prototype giúp học từ phản hồi sớm.",
              "id": "2.3-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 24,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            },
            {
              "stem": "Incremental delivery nhấn mạnh điều gì?",
              "options": [
                "Chỉ viết thiết kế chi tiết",
                "Giao từng phần hữu ích cho người dùng",
                "Chỉ tạo bản nội bộ không ai dùng",
                "Đợi tất cả chức năng hoàn tất"
              ],
              "answer": 1,
              "explanation": "Ở mỗi lần bàn giao, người dùng đã có thể dùng một phần của sản phẩm vào công việc thực tế.",
              "id": "2.3-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 24,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            },
            {
              "stem": "Yêu cầu ưu tiên cao nên được đưa vào khi nào?",
              "options": [
                "Trong những phiên bản đầu, nếu điều kiện cho phép",
                "Luôn để cuối",
                "Chỉ sau bảo trì",
                "Không cần đưa vào"
              ],
              "answer": 0,
              "explanation": "Làm chức năng quan trọng sớm giúp người dùng nhận được lợi ích sớm và có nhiều thời gian góp ý.",
              "id": "2.3-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 24,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            },
            {
              "stem": "Vì sao thay đổi có thể tốn hơn việc viết thêm mã?",
              "options": [
                "Vì mọi thay đổi đều vô ích",
                "Vì không thể sửa tài liệu",
                "Vì chỉ có phần cứng thay đổi",
                "Còn cần phân tích lại và sửa phần liên quan"
              ],
              "answer": 3,
              "explanation": "Đổi một quy tắc nghiệp vụ có thể buộc nhóm sửa lại tài liệu, thiết kế, mã nguồn và cả các ca kiểm thử.",
              "id": "2.3-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 24,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            }
          ]
        },
        {
          "id": "2.4",
          "title": "Cải tiến quy trình và các mức trưởng thành",
          "minutes": 10,
          "objectives": [
            "Dùng số liệu trước và sau thay đổi để đánh giá hiệu quả",
            "Sắp xếp năm mức trưởng thành của mô hình CMM"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Cải tiến quy trình nhằm nâng chất lượng, giảm chi phí hoặc rút ngắn thời gian phát triển. Chu trình gồm đo lường, phân tích và thay đổi quy trình. Phải biết tình trạng ban đầu để đánh giá thay đổi có tác dụng hay không. Một thay đổi cần được theo dõi qua dữ liệu, chẳng hạn thời gian xử lý lỗi hoặc tỷ lệ lỗi lọt sang giai đoạn sau."
            },
            {
              "type": "table",
              "headers": [
                "Bước",
                "Việc làm"
              ],
              "rows": [
                [
                  "Measurement",
                  "Đo một số thuộc tính để có baseline"
                ],
                [
                  "Analysis",
                  "Xác định nút thắt và điểm yếu của quy trình hiện tại"
                ],
                [
                  "Change",
                  "Áp dụng thay đổi và tiếp tục đo hiệu quả"
                ]
              ]
            },
            {
              "type": "bullets",
              "items": [
                "Maturity-based improvement củng cố quản lý, chuẩn hóa, quản lý chất lượng và tối ưu hóa quy trình.",
                "CMM truyền thống thường được học theo thứ tự Initial → Repeatable → Defined → Managed → Optimizing.",
                "Cần phân biệt tên mức của CMM truyền thống với CMMI khi đề bài chỉ rõ mô hình."
              ]
            },
            {
              "type": "example",
              "title": "Đo xem nhóm có sửa lỗi nhanh hơn không",
              "text": "Trước khi điều chỉnh, nhóm mất trung bình ba ngày để xử lý một lỗi. Phần lớn thời gian là chờ người khác xem lại mã. Nhóm dành một khung giờ mỗi ngày để rà soát mã rồi đo lại thời gian xử lý lỗi. Mốc ba ngày ban đầu là cơ sở so sánh (baseline)."
            }
          ],
          "sources": [
            {
              "path": "Slide-25.pdf",
              "page": 30,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 31,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 32,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 35,
              "label": "Chương 2 · Quy trình phần mềm"
            }
          ],
          "checks": [
            {
              "stem": "Baseline trong cải tiến quy trình dùng để làm gì?",
              "options": [
                "Đảm bảo dự án không có lỗi",
                "Chỉ đánh số phiên bản",
                "So sánh trước và sau thay đổi",
                "Thay thế mọi chỉ số chất lượng"
              ],
              "answer": 2,
              "explanation": "Measurement tạo dữ liệu nền để đánh giá hiệu quả.",
              "id": "2.4-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 30,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            },
            {
              "stem": "Xác định nút thắt quy trình thuộc bước nào?",
              "options": [
                "Biên dịch",
                "Process analysis",
                "Process change duy nhất",
                "Viết hướng dẫn người dùng"
              ],
              "answer": 1,
              "explanation": "Analysis xem quy trình hiện tại và tìm điểm yếu.",
              "id": "2.4-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 30,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            },
            {
              "stem": "Thứ tự chu trình cải tiến phù hợp là gì?",
              "options": [
                "Đo lường → phân tích → thay đổi",
                "Thay đổi tùy ý → bỏ đo",
                "Biên dịch → quảng cáo → xóa lỗi",
                "Đóng dự án → thu thập yêu cầu"
              ],
              "answer": 0,
              "explanation": "Sau thay đổi, chu trình tiếp tục đo để phản hồi.",
              "id": "2.4-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 30,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            },
            {
              "stem": "Mức cao nhất trong CMM truyền thống là gì?",
              "options": [
                "Initial",
                "Repeatable",
                "Defined",
                "Optimizing"
              ],
              "answer": 3,
              "explanation": "Optimizing chú trọng cải tiến quy trình liên tục.",
              "id": "2.4-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-25.pdf",
                  "page": 30,
                  "label": "Chương 2 · Quy trình phần mềm"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 3,
      "title": "Phát triển linh hoạt",
      "english": "Agile Software Development",
      "summary": "Tìm hiểu cách một nhóm Agile chia nhỏ công việc, kiểm thử và điều chỉnh kế hoạch theo phản hồi của người dùng.",
      "lessons": [
        {
          "id": "3.1",
          "title": "Khi nào nên áp dụng Agile?",
          "minutes": 10,
          "objectives": [
            "Giải thích cách phản hồi của khách hàng tác động đến từng vòng phát triển",
            "Nhận ra những điều kiện thuận lợi và khó khăn khi áp dụng Agile"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Với **Agile**, nhóm làm việc theo các vòng ngắn. Trong mỗi vòng, nhóm làm rõ yêu cầu, thiết kế và lập trình một phần sản phẩm, sau đó lấy ý kiến của các bên liên quan. Nhờ phản hồi sớm, nhóm có thể điều chỉnh thứ tự ưu tiên. Để sửa đổi thường xuyên mà vẫn kiểm soát được rủi ro, nhóm cần giữ mã dễ hiểu, tự động hóa kiểm thử và viết đủ tài liệu cho dự án."
            },
            {
              "type": "bullets",
              "items": [
                "Khách hàng giúp chọn việc cần làm trước và nhận xét từng phiên bản (customer involvement).",
                "Nhóm bàn giao từng phần hữu ích (incremental delivery), tận dụng kỹ năng của từng thành viên và điều chỉnh cách làm việc khi cần.",
                "Nhóm sẵn sàng điều chỉnh khi nhu cầu thay đổi (embrace change), đồng thời giữ cho thiết kế và quy trình đơn giản nhất có thể (maintain simplicity)."
              ]
            },
            {
              "type": "example",
              "title": "Khách hàng có thể góp ý thường xuyên đến đâu?",
              "text": "Một cửa hàng có thể dùng thử ứng dụng sau mỗi tuần và đề nghị đổi cách nhập đơn. Nhóm có thể điều chỉnh ngay vòng sau. Với phần mềm có ảnh hưởng đến an toàn, nhóm còn phải dành thời gian phân tích rủi ro, phối hợp và lưu bằng chứng kiểm tra."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Agile cần kỷ luật kỹ thuật và tương tác. Các yêu cầu về tài liệu, hợp đồng và quy định vẫn phải được đáp ứng theo dự án."
            }
          ],
          "sources": [
            {
              "path": "Slide-26.pdf",
              "page": 3,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 4,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 7,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 8,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 9,
              "label": "Chương 3 · Phát triển linh hoạt"
            }
          ],
          "checks": [
            {
              "stem": "Trong Agile, nhóm tổ chức việc đặc tả, thiết kế và lập trình như thế nào?",
              "options": [
                "Chỉ viết tài liệu",
                "Xen kẽ qua các vòng lặp",
                "Luôn kết thúc toàn bộ đặc tả trước nhiều năm",
                "Bỏ hoàn toàn thiết kế"
              ],
              "answer": 1,
              "explanation": "Nhóm thực hiện cả ba hoạt động trong từng vòng phát triển rồi điều chỉnh dựa trên phản hồi.",
              "id": "3.1-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 3,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            },
            {
              "stem": "Khách hàng trong Agile đóng góp gì?",
              "options": [
                "Ưu tiên yêu cầu và đánh giá phiên bản",
                "Chỉ thanh toán sau cùng",
                "Không liên lạc với nhóm",
                "Chỉ kiểm tra cú pháp"
              ],
              "answer": 0,
              "explanation": "Customer involvement là một nguyên tắc chính.",
              "id": "3.1-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 3,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            },
            {
              "stem": "Maintain simplicity khuyến khích gì?",
              "options": [
                "Thêm mọi tính năng dự đoán",
                "Bỏ mọi kiểm thử",
                "Không bao giờ chỉnh mã",
                "Loại bỏ độ phức tạp không cần thiết"
              ],
              "answer": 3,
              "explanation": "Sự đơn giản áp dụng cho cả phần mềm và quy trình.",
              "id": "3.1-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 3,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            },
            {
              "stem": "Điều kiện nào thuận lợi cho việc áp dụng Agile?",
              "options": [
                "Chỉ có yêu cầu cố định vĩnh viễn",
                "Cấm mọi phản hồi",
                "Nhóm nhỏ hoặc vừa, khách hàng thường xuyên tham gia",
                "Khách hàng hoàn toàn không thể trao đổi"
              ],
              "answer": 2,
              "explanation": "Khi khách hàng thường xuyên góp ý, nhóm có thể phát hiện hiểu nhầm và sửa ngay ở vòng tiếp theo.",
              "id": "3.1-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 3,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            }
          ]
        },
        {
          "id": "3.2",
          "title": "XP, câu chuyện người dùng và cải thiện cấu trúc mã",
          "minutes": 10,
          "objectives": [
            "Chia một user story thành các công việc có thể ước lượng",
            "Nhận diện refactoring, lập trình theo cặp và trách nhiệm chung đối với mã nguồn"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**Extreme Programming (XP)** khuyến khích phát hành từng phần nhỏ, giữ thiết kế đơn giản và duy trì nhịp làm việc lâu dài. Khách hàng mô tả điều họ muốn làm bằng một câu chuyện người dùng (user story), chẳng hạn “Là bệnh nhân, tôi muốn nhận lời nhắc để không quên lịch khám”. Nhóm chia câu chuyện thành các công việc (task) để ước lượng, còn khách hàng quyết định câu chuyện nào cần làm trước."
            },
            {
              "type": "table",
              "headers": [
                "Thực hành",
                "Tác dụng"
              ],
              "rows": [
                [
                  "Refactoring",
                  "Cải thiện cấu trúc và khả năng hiểu mã, giữ hành vi quan sát được"
                ],
                [
                  "Pair programming",
                  "Hai người cùng làm, review liên tục và chia sẻ kiến thức"
                ],
                [
                  "Continuous integration",
                  "Tích hợp thường xuyên, chạy lại kiểm thử sau thay đổi"
                ],
                [
                  "Collective ownership",
                  "Nhóm cùng chịu trách nhiệm về mã và giảm vùng kiến thức độc quyền"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Hai màn hình cùng tính tổng tiền",
              "text": "Cả màn hình giỏ hàng lẫn màn hình thanh toán đều chứa cùng một đoạn mã tính tổng. Nhóm chuyển đoạn mã đó vào hàm tinhTongTien() rồi cho cả hai màn hình gọi lại. Để kiểm tra việc tái cấu trúc, nhóm thử cùng một giỏ hàng và so sánh kết quả trước và sau khi sửa."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Khi tái cấu trúc mã, cùng một đầu vào phải cho kết quả như trước. Nếu nhóm thay đổi cách tính giá để thêm ưu đãi mới, đó là thay đổi chức năng."
            }
          ],
          "sources": [
            {
              "path": "Slide-26.pdf",
              "page": 11,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 12,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 15,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 18,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 27,
              "label": "Chương 3 · Phát triển linh hoạt"
            }
          ],
          "checks": [
            {
              "stem": "User story thường được nhóm phát triển chia thành gì?",
              "options": [
                "Các loại giấy phép",
                "Các công việc nhỏ (task) có thể ước lượng được",
                "Chỉ phiên bản hệ điều hành",
                "Các bảng lương"
              ],
              "answer": 1,
              "explanation": "Chia nhỏ công việc giúp nhóm ước lượng thời gian, chi phí và sắp xếp lịch thực hiện.",
              "id": "3.2-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 11,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            },
            {
              "stem": "Thay tên phương thức khó hiểu, giữ nguyên kết quả, là gì?",
              "options": [
                "Refactoring",
                "Bổ sung yêu cầu nghiệp vụ",
                "Beta testing",
                "Thay đổi môi trường"
              ],
              "answer": 0,
              "explanation": "Refactoring cải thiện cấu trúc và khả năng hiểu mã.",
              "id": "3.2-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 11,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            },
            {
              "stem": "Lợi ích quan trọng của pair programming là gì?",
              "options": [
                "Mỗi người bị cấm đọc mã của người kia",
                "Đảm bảo không bao giờ có lỗi",
                "Loại bỏ mọi kiểm thử",
                "Chia sẻ kiến thức và rà soát mã liên tục"
              ],
              "answer": 3,
              "explanation": "Khi cùng làm việc trên một đoạn mã, hai người có thể góp ý ngay và cùng hiểu cách chương trình hoạt động.",
              "id": "3.2-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 11,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            },
            {
              "stem": "Collective ownership có nghĩa là gì?",
              "options": [
                "Chỉ quản lý được xem mã",
                "Mã không cần người chịu trách nhiệm",
                "Nhóm cùng có trách nhiệm với toàn bộ mã",
                "Mỗi tệp chỉ một người được biết"
              ],
              "answer": 2,
              "explanation": "XP tránh các vùng chuyên môn bị cô lập.",
              "id": "3.2-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 11,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            }
          ]
        },
        {
          "id": "3.3",
          "title": "Viết kiểm thử trước khi lập trình với TDD",
          "minutes": 10,
          "objectives": [
            "Mô tả ba bước của một vòng lặp TDD",
            "Giải thích vì sao cần chạy lại các ca kiểm thử cũ sau mỗi thay đổi"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Với cách làm **test-first**, nhóm viết ca kiểm thử trước khi viết mã cho tính năng tương ứng. Trong **TDD (Test-Driven Development)**, nhóm lặp lại ba bước. Đầu tiên, viết một ca kiểm thử và xác nhận nó thất bại vì tính năng còn thiếu. Tiếp theo, viết vừa đủ mã để ca kiểm thử đó đạt. Cuối cùng, chỉnh lại cấu trúc mã cho dễ hiểu và chạy lại cả bộ kiểm thử để phát hiện lỗi hồi quy."
            },
            {
              "type": "bullets",
              "items": [
                "Mỗi ca kiểm thử cần có dữ liệu đầu vào, thao tác và kết quả mong đợi. Công cụ như JUnit giúp tự động chạy lại các ca này.",
                "Khách hàng có thể cùng nhóm xây dựng các ca kiểm thử chấp nhận (acceptance tests) để xác nhận tính năng đáp ứng đúng nhu cầu.",
                "Nhiều ca kiểm thử vẫn có thể bỏ sót ngoại lệ hoặc một chuỗi thao tác phức tạp trên giao diện. Hãy xem mỗi ca thực sự kiểm tra điều gì."
              ]
            },
            {
              "type": "example",
              "title": "Đơn hàng nào được miễn phí vận chuyển?",
              "text": "Cửa hàng miễn phí vận chuyển cho đơn từ 500.000 đồng. Trước tiên, viết một ca kiểm thử yêu cầu đơn đúng 500.000 đồng có phí vận chuyển bằng 0. Khi ca này thất bại, viết mã để đáp ứng yêu cầu. Cuối cùng, đặt tên rõ ràng cho hằng số 500.000 và chạy lại các ca kiểm thử."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Viết kiểm thử trước giúp làm rõ yêu cầu và tạo dần bộ kiểm thử hồi quy. Dù từng hàm đều vượt qua kiểm thử, nhóm vẫn phải kiểm tra cách các phần phối hợp với nhau."
            }
          ],
          "sources": [
            {
              "path": "Slide-26.pdf",
              "page": 20,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 21,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 22,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 24,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 25,
              "label": "Chương 3 · Phát triển linh hoạt"
            }
          ],
          "checks": [
            {
              "stem": "Trong test-first, kiểm thử được viết khi nào?",
              "options": [
                "Không cần viết",
                "Trước mã hiện thực chức năng tương ứng",
                "Chỉ sau khi khách hàng phàn nàn",
                "Sau khi kết thúc bảo trì"
              ],
              "answer": 1,
              "explanation": "Viết test sớm làm rõ yêu cầu cần hiện thực.",
              "id": "3.3-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 20,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            },
            {
              "stem": "Một ca kiểm thử tự động cần đối chiếu điều gì?",
              "options": [
                "Kết quả thực tế so với kết quả mong đợi",
                "Chỉ tên tác giả",
                "Chỉ thời gian nghỉ của nhóm",
                "Chỉ số tệp mã"
              ],
              "answer": 0,
              "explanation": "Ca kiểm thử phải biết kết quả nào được coi là đúng để có thể tự xác định đạt hay không đạt.",
              "id": "3.3-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 20,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            },
            {
              "stem": "Chạy lại kiểm thử cũ sau khi thêm chức năng nhằm phát hiện gì?",
              "options": [
                "Chỉ thiếu tài liệu tiếp thị",
                "Chỉ sai tên khách hàng",
                "Chỉ thay đổi chi phí mua máy",
                "Lỗi hồi quy"
              ],
              "answer": 3,
              "explanation": "Regression testing kiểm tra chức năng đã chạy vẫn còn đúng.",
              "id": "3.3-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 20,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            },
            {
              "stem": "Nhiều kiểm thử có chắc bao phủ hoàn toàn hệ thống không?",
              "options": [
                "Chỉ cần hơn mười test",
                "Chỉ cần chạy một lần",
                "Chưa chắc, có thể còn thiếu nhánh và ngoại lệ",
                "Luôn chắc chắn"
              ],
              "answer": 2,
              "explanation": "Slide nêu khó đánh giá tính đầy đủ của tập kiểm thử.",
              "id": "3.3-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 20,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            }
          ]
        },
        {
          "id": "3.4",
          "title": "Scrum vận hành như thế nào?",
          "minutes": 10,
          "objectives": [
            "Phân biệt trách nhiệm của Product Owner, Scrum Master và nhóm phát triển",
            "Dùng backlog và velocity để ước lượng khối lượng công việc cho một sprint"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Trong **Scrum**, nhóm phát triển sản phẩm qua các vòng làm việc có thời lượng cố định, gọi là sprint. **Product Owner** sắp xếp các công việc trong Product Backlog theo giá trị và mức ưu tiên. **Nhóm phát triển** tự tổ chức công việc trong sprint. **Scrum Master** giúp nhóm áp dụng Scrum và tháo gỡ trở ngại. Cuối sprint, nhóm cùng các bên liên quan xem lại kết quả để điều chỉnh kế hoạch."
            },
            {
              "type": "table",
              "headers": [
                "Thuật ngữ",
                "Ý nghĩa khi ôn theo slide"
              ],
              "rows": [
                [
                  "Sprint",
                  "Vòng phát triển có thời lượng cố định, slide nêu thường 2–4 tuần"
                ],
                [
                  "Product increment",
                  "Phần sản phẩm hoàn tất, hướng tới có thể bàn giao"
                ],
                [
                  "Daily Scrum",
                  "Trao đổi ngắn về tiến độ, vấn đề và kế hoạch"
                ],
                [
                  "Velocity",
                  "Ước lượng lượng nỗ lực backlog nhóm hoàn thành trong một sprint"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Một sprint cho ứng dụng đặt lịch",
              "text": "Danh sách công việc gồm tìm bác sĩ, đặt lịch và nhắc hẹn. Product Owner ưu tiên hai mục đầu. Nhóm thấy có thể hoàn thành cả hai trong một sprint nên chọn làm trước. Cuối sprint, nhóm trình diễn tính năng đặt lịch để lấy ý kiến cho vòng tiếp theo."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Velocity cho biết lượng việc nhóm đã hoàn thành trong một sprint. Ví dụ, nếu vài sprint gần đây nhóm thường hoàn thành 20 điểm công việc, nhóm có thể dùng mốc này để dự kiến khối lượng cho sprint tiếp theo."
            }
          ],
          "sources": [
            {
              "path": "Slide-26.pdf",
              "page": 30,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 31,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 32,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 33,
              "label": "Chương 3 · Phát triển linh hoạt"
            },
            {
              "path": "Slide-26.pdf",
              "page": 36,
              "label": "Chương 3 · Phát triển linh hoạt"
            }
          ],
          "checks": [
            {
              "stem": "Ai chịu trách nhiệm ưu tiên product backlog?",
              "options": [
                "Chỉ người viết tài liệu",
                "Product owner",
                "Mọi người dùng tự sắp xếp bản riêng",
                "Chỉ máy chủ"
              ],
              "answer": 1,
              "explanation": "Product owner liên tục xem xét backlog theo nhu cầu kinh doanh.",
              "id": "3.4-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 30,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            },
            {
              "stem": "Sprint trong slide có đặc điểm gì?",
              "options": [
                "Một vòng phát triển có thời lượng cố định",
                "Một tài liệu chỉ được viết một lần",
                "Một kiểu sơ đồ lớp",
                "Một giấy phép mã nguồn mở"
              ],
              "answer": 0,
              "explanation": "Slide nêu sprint thường kéo dài 2–4 tuần.",
              "id": "3.4-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 30,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            },
            {
              "stem": "Scrum master chủ yếu đóng vai trò nào?",
              "options": [
                "Tự quyết mọi yêu cầu sản phẩm",
                "Viết toàn bộ mã thay nhóm",
                "Chỉ duyệt chi phí phần cứng",
                "Hỗ trợ quy trình và tháo gỡ trở ngại"
              ],
              "answer": 3,
              "explanation": "Scrum Master giúp nhóm áp dụng Scrum và hỗ trợ xử lý những vướng mắc cản trở công việc.",
              "id": "3.4-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 30,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            },
            {
              "stem": "Velocity giúp nhóm ước lượng điều gì?",
              "options": [
                "Số khách truy cập chắc chắn",
                "Tổng số năm tuổi sản phẩm",
                "Khối lượng công việc nhóm có thể hoàn thành trong một sprint",
                "Tốc độ xung nhịp CPU"
              ],
              "answer": 2,
              "explanation": "Nhìn vào lượng việc đã hoàn thành ở các sprint trước, nhóm có thể dự kiến lượng việc phù hợp cho sprint tiếp theo.",
              "id": "3.4-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-26.pdf",
                  "page": 30,
                  "label": "Chương 3 · Phát triển linh hoạt"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 4,
      "title": "Kỹ nghệ yêu cầu",
      "english": "Requirements Engineering",
      "summary": "Từ một nhu cầu còn mơ hồ, học cách viết yêu cầu rõ ràng, kiểm tra được và dễ cập nhật khi có thay đổi.",
      "lessons": [
        {
          "id": "4.1",
          "title": "Ai liên quan đến hệ thống và họ cần gì?",
          "minutes": 10,
          "objectives": [
            "Nhận diện các bên liên quan (stakeholder), kể cả người gián tiếp chịu ảnh hưởng",
            "Chuyển một nhu cầu của người dùng thành yêu cầu hệ thống cụ thể"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Khi phân tích yêu cầu, trước hết hãy tìm hiểu ai sử dụng hệ thống và ai chịu ảnh hưởng từ nó. Họ đều là **các bên liên quan (stakeholder)**. Yêu cầu người dùng (user requirements) diễn đạt nhu cầu bằng lời văn và hình vẽ dễ hiểu. Yêu cầu hệ thống (system requirements) mô tả dịch vụ và ràng buộc đủ chi tiết để nhóm phát triển và kiểm thử có thể làm việc."
            },
            {
              "type": "table",
              "headers": [
                "Đối tượng",
                "Ví dụ quan tâm trong Mentcare"
              ],
              "rows": [
                [
                  "Bệnh nhân",
                  "Thông tin sức khỏe và quyền riêng tư"
                ],
                [
                  "Bác sĩ, điều dưỡng",
                  "Quy trình điều trị và phối hợp"
                ],
                [
                  "Lễ tân",
                  "Đặt lịch và cập nhật hồ sơ"
                ],
                [
                  "Nhân viên IT",
                  "Cài đặt, vận hành và bảo trì"
                ],
                [
                  "Quản lý và người phụ trách đạo đức",
                  "Báo cáo, chính sách và trách nhiệm"
                ]
              ]
            },
            {
              "type": "example",
              "title": "“Tìm lịch khám” nghĩa là tìm ở đâu?",
              "text": "Lễ tân muốn tìm lịch khám của một bệnh nhân. Người lập trình hiểu là tìm tại phòng khám hiện tại, còn lễ tân cần tra cứu trên toàn hệ thống. Để tránh hiểu nhầm, yêu cầu chi tiết phải nêu rõ phạm vi tìm kiếm, thông tin đầu vào, quyền truy cập và kết quả cần hiển thị."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Stakeholder gồm cả người gián tiếp bị ảnh hưởng. Người trả tiền, người sử dụng và người vận hành có thể là các nhóm khác nhau."
            }
          ],
          "sources": [
            {
              "path": "Slide-27.pdf",
              "page": 4,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 6,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 9,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 10,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 16,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            }
          ],
          "checks": [
            {
              "stem": "User requirements thường viết cho ai?",
              "options": [
                "Khách hàng và người dùng",
                "Chỉ trình biên dịch",
                "Chỉ nhà sản xuất bộ nhớ",
                "Chỉ người viết mã assembly"
              ],
              "answer": 0,
              "explanation": "Ngôn ngữ cần dễ hiểu với người không có nền tảng kỹ thuật.",
              "id": "4.1-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 4,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Stakeholder được hiểu là ai?",
              "options": [
                "Chỉ người trả tiền",
                "Chỉ lập trình viên",
                "Chỉ quản trị cơ sở dữ liệu",
                "Cá nhân hoặc tổ chức có lợi ích liên quan hoặc chịu ảnh hưởng từ hệ thống"
              ],
              "answer": 3,
              "explanation": "Ví dụ, bệnh nhân có thể chịu ảnh hưởng bởi cách phần mềm lưu hồ sơ ngay cả khi họ không trực tiếp dùng hệ thống.",
              "id": "4.1-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 4,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "System requirements khác user requirements ở điểm nào?",
              "options": [
                "Chỉ có hình minh họa",
                "Không dùng để kiểm thử",
                "Thường chi tiết và kỹ thuật hơn",
                "Luôn không có ràng buộc"
              ],
              "answer": 2,
              "explanation": "System requirements phục vụ nhà phát triển và bên nhận hợp đồng.",
              "id": "4.1-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 4,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Từ “tìm kiếm” không xác định phạm vi có thể gây vấn đề gì?",
              "options": [
                "Không thể viết bằng tiếng Việt",
                "Các bên diễn giải yêu cầu khác nhau",
                "Luôn làm chương trình chạy nhanh hơn",
                "Tự động hoàn thiện đặc tả"
              ],
              "answer": 1,
              "explanation": "Ví dụ Mentcare minh họa sự mơ hồ giữa tìm một phòng khám và tất cả phòng khám.",
              "id": "4.1-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 4,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            }
          ]
        },
        {
          "id": "4.2",
          "title": "Yêu cầu chức năng và phi chức năng",
          "minutes": 10,
          "objectives": [
            "Phân biệt chức năng cần có với điều kiện mà chức năng đó phải đáp ứng",
            "Viết lại mục tiêu chất lượng thành yêu cầu có thể đo được"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**Yêu cầu chức năng** trả lời câu hỏi “Hệ thống cần làm gì khi nhận đầu vào này?”. **Yêu cầu phi chức năng** nêu tiêu chí chất lượng hoặc ràng buộc mà sản phẩm, quy trình và môi trường vận hành phải đáp ứng. Chẳng hạn, bảo mật là một yêu cầu về chất lượng. Để đáp ứng yêu cầu đó, nhóm có thể phải bổ sung chức năng đăng nhập và phân quyền."
            },
            {
              "type": "table",
              "headers": [
                "Loại",
                "Ví dụ"
              ],
              "rows": [
                [
                  "Functional",
                  "Mỗi ngày hệ thống tạo danh sách bệnh nhân dự kiến đến từng phòng khám"
                ],
                [
                  "Product non-functional",
                  "Trong giờ làm việc, tổng thời gian ngừng dịch vụ mỗi ngày không vượt mức đã thỏa thuận"
                ],
                [
                  "Organisational",
                  "Người dùng xác thực bằng thẻ định danh của đơn vị"
                ],
                [
                  "External",
                  "Hệ thống tuân thủ quy định bảo vệ hồ sơ bệnh nhân được chỉ rõ trong yêu cầu"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Làm sao biết ứng dụng có dễ dùng?",
              "text": "“Ứng dụng phải dễ dùng” chưa cho biết cách đánh giá. Có thể viết cụ thể hơn như sau. “Sau tối đa bốn giờ đào tạo, nhân viên lễ tân mới có thể tự đặt, đổi và hủy lịch mà không cần trợ giúp.” Nhóm kiểm thử đã biết cần mời ai, giao việc gì và quan sát kết quả nào."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Tên tính năng chưa đủ để phân loại. Hãy xét câu đang yêu cầu hệ thống làm gì hay đặt ràng buộc nào lên việc cung cấp dịch vụ."
            }
          ],
          "sources": [
            {
              "path": "Slide-27.pdf",
              "page": 13,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 18,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 19,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 21,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 24,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 25,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            }
          ],
          "checks": [
            {
              "stem": "“Hệ thống tạo báo cáo hẹn khám hằng ngày” là loại gì?",
              "options": [
                "Yêu cầu chức năng",
                "Chỉ mục tiêu dễ dùng",
                "Chỉ hạn chế tổ chức",
                "Không phải yêu cầu"
              ],
              "answer": 0,
              "explanation": "Câu này mô tả dịch vụ cụ thể hệ thống phải cung cấp.",
              "id": "4.2-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 13,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "“Thời gian phản hồi tối đa 2 giây với tải đã xác định” thường là gì?",
              "options": [
                "Chỉ tên use case",
                "Chỉ nhiệm vụ của tiếp thị",
                "Không kiểm chứng được",
                "Yêu cầu phi chức năng của sản phẩm"
              ],
              "answer": 3,
              "explanation": "Đó là ràng buộc hiệu năng có thể đo trong điều kiện nêu rõ.",
              "id": "4.2-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 13,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Một yêu cầu phi chức năng có thể tạo thêm yêu cầu chức năng không?",
              "options": [
                "Chỉ khi bỏ toàn bộ hệ thống",
                "Chỉ trong phần mềm giải trí",
                "Có, ví dụ yêu cầu bảo vệ dữ liệu dẫn đến chức năng xác thực",
                "Không bao giờ"
              ],
              "answer": 2,
              "explanation": "Để bảo vệ dữ liệu, hệ thống có thể cần xác thực danh tính, phân quyền và ghi lại lịch sử truy cập.",
              "id": "4.2-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 13,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Phát biểu nào dễ kiểm chứng hơn?",
              "options": [
                "Mọi người đều thích hệ thống",
                "Người dùng hoàn thành thao tác sau tối đa bốn giờ đào tạo",
                "Hệ thống phải thật tiện",
                "Hệ thống phải tuyệt vời"
              ],
              "answer": 1,
              "explanation": "Có mốc thời gian và thao tác cụ thể, nhóm có thể quan sát xem người dùng đã hoàn thành yêu cầu hay chưa.",
              "id": "4.2-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 13,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            }
          ]
        },
        {
          "id": "4.3",
          "title": "Thu thập và phân tích yêu cầu",
          "minutes": 10,
          "objectives": [
            "Chọn cách phỏng vấn, quan sát hoặc dùng bản mẫu theo tình huống",
            "Mô tả một kịch bản gồm luồng chính, ngoại lệ và kết quả cuối cùng"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**Thu thập yêu cầu (elicitation)** bắt đầu từ việc tìm hiểu công việc thực tế, hệ thống hiện có và nhu cầu của các bên liên quan. Việc này thường phải lặp lại vì người dùng có thể chưa diễn đạt được hết điều họ cần hoặc dùng những thuật ngữ riêng. Khi đã có thông tin, nhóm phân loại, sắp xếp ưu tiên và thương lượng để giải quyết các yêu cầu xung đột."
            },
            {
              "type": "table",
              "headers": [
                "Kỹ thuật",
                "Hữu ích khi"
              ],
              "rows": [
                [
                  "Phỏng vấn đóng",
                  "Cần câu trả lời cụ thể cho vấn đề đã xác định"
                ],
                [
                  "Phỏng vấn mở",
                  "Muốn khám phá trải nghiệm và vấn đề chưa biết"
                ],
                [
                  "Ethnography",
                  "Cần quan sát cách người dùng thực sự làm việc"
                ],
                [
                  "Story, scenario, prototype",
                  "Cần ví dụ cụ thể để stakeholder phản hồi"
                ]
              ]
            },
            {
              "type": "bullets",
              "items": [
                "Scenario nên nêu tình huống đầu, luồng bình thường, điều có thể sai, hoạt động đồng thời và trạng thái kết thúc.",
                "Quan sát giúp phát hiện quy tắc ngầm mà người dùng khó diễn đạt trong phỏng vấn.",
                "Người phân tích cần cởi mở, kiểm tra giả định và dùng câu hỏi gợi mở để tạo trao đổi."
              ]
            },
            {
              "type": "example",
              "title": "Điều gì xảy ra khi người dùng tải ảnh lên?",
              "text": "Người dùng đã đăng nhập vào iLearn, chọn dự án rồi tải ảnh lên. Hệ thống báo cho người kiểm duyệt và chuyển ảnh sang trạng thái chờ duyệt. Nhóm cần hỏi thêm cách xử lý nếu tên ảnh bị trùng hoặc dự án chưa có người kiểm duyệt."
            }
          ],
          "sources": [
            {
              "path": "Slide-27.pdf",
              "page": 27,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 30,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 31,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 32,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 34,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 35,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 38,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 40,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            }
          ],
          "checks": [
            {
              "stem": "Ethnography là kỹ thuật gì?",
              "options": [
                "Quan sát và phân tích công việc thực tế",
                "Chỉ dịch mã nguồn",
                "Chỉ kiểm tra cú pháp",
                "Chỉ thống kê số lớp"
              ],
              "answer": 0,
              "explanation": "Kỹ thuật quan sát giúp nhận ra bối cảnh xã hội, tổ chức và quy tắc ngầm.",
              "id": "4.3-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 27,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Khi hai nhóm có yêu cầu xung đột, cần bước nào?",
              "options": [
                "Tự ý xóa một stakeholder",
                "Bỏ mọi yêu cầu",
                "Chỉ viết thêm mã",
                "Ưu tiên và thương lượng"
              ],
              "answer": 3,
              "explanation": "Hai nhóm cần thống nhất yêu cầu nào quan trọng hơn và cách xử lý phần mâu thuẫn.",
              "id": "4.3-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 27,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Scenario đầy đủ nên có thêm gì ngoài luồng bình thường?",
              "options": [
                "Chỉ màu sơ đồ",
                "Chỉ tên công ty",
                "Ngoại lệ và trạng thái kết thúc",
                "Chỉ tên người viết"
              ],
              "answer": 2,
              "explanation": "Slide còn nêu tình huống đầu và các hoạt động đồng thời.",
              "id": "4.3-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 27,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Vì sao elicitation thường lặp lại?",
              "options": [
                "Vì không cần ghi chép",
                "Nhu cầu và hiểu biết của stakeholder tiếp tục thay đổi",
                "Vì yêu cầu luôn đầy đủ từ đầu",
                "Vì mọi người dùng nói cùng thuật ngữ"
              ],
              "answer": 1,
              "explanation": "Yêu cầu thay đổi và stakeholder có thể chưa diễn đạt được điều họ cần.",
              "id": "4.3-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 27,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            }
          ]
        },
        {
          "id": "4.4",
          "title": "Viết tài liệu đặc tả yêu cầu (SRS)",
          "minutes": 10,
          "objectives": [
            "Phát hiện câu mô tả yêu cầu mơ hồ hoặc gộp nhiều ý",
            "Chọn cách mô tả bằng văn bản, bảng quyết định hoặc sơ đồ"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Đặc tả (specification) ghi lại yêu cầu người dùng và hệ thống để các bên có cơ sở thống nhất, phát triển và kiểm thử. SRS mô tả điều hệ thống cần làm và các ràng buộc liên quan. Mỗi phát biểu nên diễn tả một yêu cầu rõ ràng, có mã định danh và ngôn ngữ nhất quán. Các biểu diễn bổ sung nhau tùy nội dung."
            },
            {
              "type": "table",
              "headers": [
                "Cách đặc tả",
                "Đặc điểm"
              ],
              "rows": [
                [
                  "Ngôn ngữ tự nhiên",
                  "Dễ tiếp cận, cần kiểm soát mơ hồ và gộp nhiều yêu cầu"
                ],
                [
                  "Ngôn ngữ có cấu trúc",
                  "Mẫu chung cho đầu vào, đầu ra, hành động, điều kiện và tác dụng phụ"
                ],
                [
                  "Bảng quyết định",
                  "Thuận tiện khi có nhiều điều kiện và hành động tương ứng"
                ],
                [
                  "Đồ họa UML",
                  "Use case và sequence bổ sung mô tả tương tác"
                ],
                [
                  "Toán học",
                  "Có thể chính xác hơn nhưng đòi hỏi nền tảng và khả năng đọc hiểu"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Mô tả thao tác chuyển hồ sơ",
              "text": "Một nhân viên có quyền truy cập chọn hồ sơ và nơi nhận, sau đó nhấn “Chuyển”. Hệ thống chuyển dữ liệu, thông báo kết quả và ghi lại lịch sử. Từ mô tả này, nhóm có thể kiểm tra riêng quyền truy cập, dữ liệu ở nơi nhận và bản ghi lịch sử."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "SRS là viết tắt của Software Requirements Specification. Có thể thêm sơ đồ kiến trúc tổng quan để người đọc hiểu bối cảnh. Khi viết từng yêu cầu, hãy tập trung vào điều hệ thống phải làm và các ràng buộc cần tuân thủ."
            }
          ],
          "sources": [
            {
              "path": "Slide-27.pdf",
              "page": 42,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 43,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 44,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 46,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 48,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 51,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 53,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            }
          ],
          "checks": [
            {
              "stem": "Vấn đề thường gặp của đặc tả ngôn ngữ tự nhiên là gì?",
              "options": [
                "Mơ hồ và gộp nhiều yêu cầu",
                "Không ai đọc được",
                "Luôn chính xác tuyệt đối",
                "Không thể ghi ràng buộc"
              ],
              "answer": 0,
              "explanation": "Một câu có thể bị hiểu theo nhiều cách. Nếu câu đó còn gộp nhiều yêu cầu, nhóm sẽ khó kiểm tra từng yêu cầu riêng.",
              "id": "4.4-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 42,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Khi nhiều điều kiện dẫn đến các hành động khác nhau, biểu diễn nào hữu ích?",
              "options": [
                "Chỉ ảnh trang trí",
                "Chỉ biểu đồ doanh thu",
                "Danh sách màu giao diện",
                "Bảng quyết định"
              ],
              "answer": 3,
              "explanation": "Tabular specification phù hợp các tổ hợp điều kiện và hành động.",
              "id": "4.4-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 42,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Một bản đặc tả có cấu trúc thường nêu những thông tin nào?",
              "options": [
                "Chỉ số dòng mã",
                "Chỉ chi phí tiếp thị",
                "Đầu vào, đầu ra, hành động và điều kiện liên quan",
                "Chỉ ảnh nhóm phát triển"
              ],
              "answer": 2,
              "explanation": "Mẫu có thể còn gồm nguồn, đích và tác dụng phụ.",
              "id": "4.4-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 42,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Trọng tâm của SRS là gì?",
              "options": [
                "Lịch nghỉ cá nhân",
                "Dịch vụ hệ thống phải cung cấp và ràng buộc",
                "Mọi dòng mã sẽ viết",
                "Chi tiết bố trí từng thanh RAM"
              ],
              "answer": 1,
              "explanation": "SRS là phát biểu chính thức về yêu cầu đối với nhà phát triển.",
              "id": "4.4-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 42,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            }
          ]
        },
        {
          "id": "4.5",
          "title": "Rà soát và thẩm định yêu cầu",
          "minutes": 10,
          "objectives": [
            "Phân biệt yêu cầu thiếu, mâu thuẫn, thiếu thực tế và khó kiểm chứng",
            "Thử viết ca kiểm thử để tìm điểm chưa rõ trong yêu cầu"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**Thẩm định yêu cầu (requirements validation)** giúp nhóm kiểm tra xem bộ yêu cầu đã mô tả đúng hệ thống khách hàng cần hay chưa. Một hiểu nhầm ban đầu có thể kéo theo sai sót trong thiết kế, mã nguồn và kiểm thử. Để phát hiện sớm, nhóm có thể cùng đọc lại yêu cầu, cho người dùng thử bản mẫu hoặc thử viết ca kiểm thử. Nếu chưa biết kết quả nào được coi là đúng, có thể yêu cầu vẫn quá mơ hồ."
            },
            {
              "type": "table",
              "headers": [
                "Tiêu chí",
                "Câu hỏi kiểm tra"
              ],
              "rows": [
                [
                  "Validity",
                  "Các dịch vụ có phục vụ đúng nhu cầu thực không?"
                ],
                [
                  "Consistency",
                  "Có mâu thuẫn giữa các yêu cầu không?"
                ],
                [
                  "Completeness",
                  "Các chức năng và điều kiện cần có đã đủ chưa?"
                ],
                [
                  "Realism",
                  "Có khả thi với ngân sách và công nghệ không?"
                ],
                [
                  "Verifiability",
                  "Có phương pháp kiểm tra khách quan không?"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Hai quy tắc giữ lịch có mâu thuẫn không?",
              "text": "Quy tắc R1 yêu cầu tự hủy lịch chưa xác nhận sau 10 phút. R2 lại yêu cầu giữ lịch đó trong 30 phút. Đến phút thứ 15, hệ thống phải hủy hay giữ lịch? Hai quy tắc thiếu nhất quán (consistency), nên nhóm cần hỏi lại người phụ trách."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Đầy đủ và nhất quán là hai tiêu chí khác nhau. Một tập yêu cầu có thể không mâu thuẫn nhưng vẫn bỏ sót chức năng."
            }
          ],
          "sources": [
            {
              "path": "Slide-27.pdf",
              "page": 56,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 57,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 58,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            }
          ],
          "checks": [
            {
              "stem": "Hai yêu cầu mâu thuẫn với nhau vi phạm tiêu chí nào?",
              "options": [
                "Consistency",
                "Chỉ portability",
                "Chỉ availability",
                "Chỉ lexical analysis"
              ],
              "answer": 0,
              "explanation": "Consistency đòi hỏi không có xung đột trong yêu cầu.",
              "id": "4.5-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 56,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Một chức năng khách hàng cần bị bỏ sót liên quan tiêu chí nào?",
              "options": [
                "Chỉ màu sắc",
                "Chỉ tốc độ biên dịch",
                "Chỉ kế thừa",
                "Completeness"
              ],
              "answer": 3,
              "explanation": "Completeness kiểm tra đủ các chức năng cần thiết.",
              "id": "4.5-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 56,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Yêu cầu vượt xa ngân sách và công nghệ vi phạm tiêu chí nào?",
              "options": [
                "Chỉ encapsulation",
                "Chỉ cohesion",
                "Realism",
                "Chỉ naming convention"
              ],
              "answer": 2,
              "explanation": "Realism xét tính khả thi trong nguồn lực hiện có.",
              "id": "4.5-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 56,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Thử viết ca kiểm thử từ một yêu cầu giúp đánh giá tiêu chí nào?",
              "options": [
                "Chỉ thứ tự constructor",
                "Verifiability",
                "Chỉ kích thước nhóm",
                "Chỉ việc chọn IDE"
              ],
              "answer": 1,
              "explanation": "Nếu không thể xác định kết quả mong đợi, yêu cầu có thể chưa kiểm chứng được.",
              "id": "4.5-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 56,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            }
          ]
        },
        {
          "id": "4.6",
          "title": "Quản lý thay đổi và truy vết yêu cầu",
          "minutes": 10,
          "objectives": [
            "Dùng liên kết truy vết để tìm những phần cần sửa khi yêu cầu thay đổi",
            "Ước lượng tác động và chi phí trước khi chấp nhận một thay đổi"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Khi một yêu cầu thay đổi, làm sao biết cần sửa những gì? Nhóm gán cho mỗi yêu cầu một mã riêng, lưu lại lịch sử và liên kết yêu cầu đó với thiết kế, mã nguồn, ca kiểm thử và các yêu cầu liên quan. Khả năng lần theo các liên kết này gọi là **truy vết (traceability)**. Đây là cơ sở để nhóm đánh giá tác động trước khi quyết định có thực hiện thay đổi hay không."
            },
            {
              "type": "bullets",
              "items": [
                "Làm rõ vấn đề, lý do cần thay đổi và nội dung đề xuất.",
                "Xác định những phần bị ảnh hưởng rồi ước lượng nhân lực, thời gian và chi phí.",
                "Nếu đề xuất được chấp nhận, cập nhật yêu cầu, mã nguồn, kiểm thử và tài liệu liên quan.",
                "Kế hoạch quản lý yêu cầu cần quy định cách ghi nhận thay đổi, những liên kết nào cần theo dõi và công cụ hỗ trợ."
              ]
            },
            {
              "type": "example",
              "title": "Đổi thời hạn hủy lịch từ 24 giờ xuống 12 giờ",
              "text": "Phòng khám muốn cho phép hủy miễn phí đến 12 giờ trước giờ khám. Từ mã yêu cầu R12, nhóm lần ra phần hiển thị thời hạn, quy tắc tính phí, nội dung tin nhắn và các ca kiểm thử sát mốc thời gian. Nhờ đó, nhóm có thể ước lượng khối lượng công việc trước khi nhận thay đổi."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Yêu cầu thay đổi do bối cảnh kinh doanh, công nghệ và ưu tiên khác nhau của nhiều nhóm người dùng. Quản lý thay đổi cần giữ được lý do và ảnh hưởng của quyết định."
            }
          ],
          "sources": [
            {
              "path": "Slide-27.pdf",
              "page": 60,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 61,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 62,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            },
            {
              "path": "Slide-27.pdf",
              "page": 63,
              "label": "Chương 4 · Kỹ nghệ yêu cầu"
            }
          ],
          "checks": [
            {
              "stem": "Traceability chủ yếu hỗ trợ việc gì?",
              "options": [
                "Theo dõi liên kết và đánh giá ảnh hưởng thay đổi",
                "Chỉ đếm số màn hình",
                "Đảm bảo yêu cầu không bao giờ đổi",
                "Thay thế mọi kiểm thử"
              ],
              "answer": 0,
              "explanation": "Từ mã yêu cầu, nhóm có thể tìm những màn hình, đoạn mã và ca kiểm thử cần xem lại khi yêu cầu thay đổi.",
              "id": "4.6-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 60,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Trước khi chấp nhận một thay đổi, nhóm cần làm gì?",
              "options": [
                "Sửa mọi tệp ngay lập tức",
                "Xóa lịch sử cũ",
                "Bỏ qua stakeholder",
                "Phân tích ảnh hưởng và chi phí"
              ],
              "answer": 3,
              "explanation": "Nhóm cần biết phải sửa những phần nào, mất bao lâu và tốn bao nhiêu chi phí để đưa ra quyết định.",
              "id": "4.6-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 60,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Vì sao nên định danh từng yêu cầu?",
              "options": [
                "Để thay tên khách hàng",
                "Để mã tự sinh luôn đúng",
                "Có thể tham chiếu và theo dõi thay đổi chính xác",
                "Để tránh mọi tài liệu"
              ],
              "answer": 2,
              "explanation": "Mã riêng giúp các bên cùng tham chiếu đúng một yêu cầu ngay cả khi cách diễn đạt đã thay đổi.",
              "id": "4.6-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 60,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            },
            {
              "stem": "Sau khi thay đổi được chấp nhận, cần cập nhật gì?",
              "options": [
                "Không cần test",
                "Các thành phần và tài liệu bị ảnh hưởng",
                "Chỉ tên dự án",
                "Chỉ màu giao diện"
              ],
              "answer": 1,
              "explanation": "Implementation phải nhất quán với yêu cầu mới và các liên kết liên quan.",
              "id": "4.6-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-27.pdf",
                  "page": 60,
                  "label": "Chương 4 · Kỹ nghệ yêu cầu"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 5,
      "title": "Mô hình hóa hệ thống",
      "english": "System Modeling",
      "summary": "Chọn và đọc sơ đồ phù hợp để mô tả ranh giới hệ thống, cách các đối tượng tương tác và cách hệ thống phản ứng với sự kiện.",
      "lessons": [
        {
          "id": "5.1",
          "title": "Ranh giới hệ thống và sơ đồ ngữ cảnh",
          "minutes": 10,
          "objectives": [
            "Xác định thành phần thuộc hệ thống và các hệ thống bên ngoài",
            "Chọn góc nhìn phù hợp để mô tả cấu trúc, tương tác hoặc hành vi"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Mô hình hóa tạo các biểu diễn trừu tượng, mỗi biểu diễn tập trung một góc nhìn. Mô hình hệ thống hiện tại giúp tìm điểm mạnh và yếu. Mô hình hệ thống dự kiến giúp thảo luận yêu cầu và thiết kế. Ranh giới hệ thống xác định phần nhóm chịu trách nhiệm xây dựng và những hệ thống bên ngoài cần tương tác."
            },
            {
              "type": "table",
              "headers": [
                "Góc nhìn",
                "Nội dung và ví dụ"
              ],
              "rows": [
                [
                  "External",
                  "Bối cảnh, ranh giới và hệ thống liên quan"
                ],
                [
                  "Interaction",
                  "Tương tác actor–system hoặc giữa thành phần"
                ],
                [
                  "Structural",
                  "Tổ chức lớp, dữ liệu và quan hệ"
                ],
                [
                  "Behavioral",
                  "Hành động, trạng thái và phản ứng với sự kiện"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Ngữ cảnh hệ thống phòng khám",
              "text": "Mentcare có thể liên hệ hệ thống hồ sơ bệnh nhân, đặt hẹn và báo cáo quản lý. Sơ đồ ngữ cảnh cho thấy các mối liên hệ này. Muốn hiểu các bước khám bệnh và trách nhiệm của người tham gia, cần thêm mô hình quy trình."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Mô hình dùng để thảo luận có thể chưa đầy đủ. Mô hình dùng sinh chương trình cần mức chính xác và đầy đủ cao hơn. DFD là ký pháp riêng, không thuộc UML."
            }
          ],
          "sources": [
            {
              "path": "Slide-28.pdf",
              "page": 3,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 4,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 5,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 8,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 10,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 13,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 42,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            }
          ],
          "checks": [
            {
              "stem": "Mô hình ngữ cảnh tập trung vào điều gì?",
              "options": [
                "Chi tiết từng vòng lặp trong mã",
                "Địa chỉ từng ô nhớ",
                "Toàn bộ lương nhân viên",
                "Ranh giới và môi trường của hệ thống"
              ],
              "answer": 3,
              "explanation": "Context model làm rõ điều gì nằm ngoài phạm vi xây dựng.",
              "id": "5.1-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 3,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "Sơ đồ UML nào phù hợp để mô tả một quy trình nghiệp vụ gồm nhiều bước?",
              "options": [
                "Chỉ deployment diagram",
                "Chỉ bảng hằng số",
                "Activity diagram",
                "Chỉ class diagram"
              ],
              "answer": 2,
              "explanation": "Sơ đồ hoạt động cho thấy thứ tự các bước, điều kiện rẽ nhánh và những việc có thể thực hiện song song.",
              "id": "5.1-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 3,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "DFD có thuộc UML không?",
              "options": [
                "Chỉ khi có actor",
                "Không",
                "Có, luôn là class diagram",
                "Có, là tên khác của sequence"
              ],
              "answer": 1,
              "explanation": "Sơ đồ luồng dữ liệu (DFD) có hệ ký hiệu riêng và nằm ngoài bộ sơ đồ UML.",
              "id": "5.1-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 3,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "Mô hình dùng để sinh chương trình cần đặc điểm gì?",
              "options": [
                "Đúng và đủ theo mục đích sinh mã",
                "Có thể tùy ý mâu thuẫn",
                "Chỉ cần đẹp",
                "Không cần mô tả hành vi"
              ],
              "answer": 0,
              "explanation": "Mức yêu cầu về độ chính xác phụ thuộc mục đích sử dụng mô hình.",
              "id": "5.1-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 3,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            }
          ]
        },
        {
          "id": "5.2",
          "title": "Sơ đồ ca sử dụng (use case)",
          "minutes": 10,
          "objectives": [
            "Xác định tác nhân (actor) và mục tiêu của họ",
            "Phân biệt include và extend qua điều kiện thực hiện và chiều mũi tên"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**Ca sử dụng (use case)** mô tả cách một tác nhân đạt được mục tiêu khi tương tác với hệ thống. **Tác nhân (actor)** là vai trò của một người hoặc một hệ thống bên ngoài. Sơ đồ cho biết ai tham gia vào việc gì. Phần mô tả bằng lời nêu sự kiện khởi đầu, điều kiện trước và sau, các bước thông thường, những cách thực hiện khác và trường hợp ngoại lệ."
            },
            {
              "type": "table",
              "headers": [
                "Quan hệ",
                "Cách đọc và chiều mũi tên"
              ],
              "rows": [
                [
                  "Association",
                  "Actor tham gia use case"
                ],
                [
                  "Include",
                  "Use case gốc tái dùng hành vi của use case được bao gồm, mũi tên hướng đến use case được include"
                ],
                [
                  "Extend",
                  "Use case mở rộng bổ sung hành vi có điều kiện tại extension point, mũi tên hướng đến use case cơ sở"
                ],
                [
                  "Generalization",
                  "Trường hợp chuyên biệt kế thừa đặc điểm của vai trò hoặc use case tổng quát"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Đặt lịch có cần kiểm tra quyền và áp dụng mã giảm giá?",
              "text": "Giả sử lần đặt lịch nào cũng phải kiểm tra quyền. Ta vẽ mũi tên include từ “Đặt lịch” đến “Kiểm tra quyền”. Nếu khách có mã giảm giá, hệ thống mới áp dụng ưu đãi. Khi ấy, mũi tên extend đi từ “Áp dụng mã” đến “Đặt lịch”."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Hãy lần theo chiều mũi tên. Với include, mũi tên trỏ đến thao tác được dùng lại mỗi khi luồng xử lý đi tới bước đó. Với extend, mũi tên trỏ từ phần bổ sung về ca sử dụng cơ sở."
            }
          ],
          "sources": [
            {
              "path": "Slide-28.pdf",
              "page": 17,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 19,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 21,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 22,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 23,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            }
          ],
          "checks": [
            {
              "stem": "Actor có thể là gì?",
              "options": [
                "Chỉ người đang viết mã",
                "Chỉ bảng dữ liệu",
                "Chỉ lớp giao diện",
                "Người hoặc hệ thống bên ngoài"
              ],
              "answer": 3,
              "explanation": "Actor là vai trò tương tác bên ngoài ranh giới hệ thống.",
              "id": "5.2-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 17,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "Mũi tên include hướng về đâu?",
              "options": [
                "Luôn hướng ra ngoài trang",
                "Không có chiều",
                "Use case được bao gồm",
                "Luôn hướng đến actor"
              ],
              "answer": 2,
              "explanation": "Base use case trỏ đến hành vi được tái dùng.",
              "id": "5.2-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 17,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "Hành vi thêm có điều kiện tại extension point phù hợp quan hệ nào?",
              "options": [
                "Chỉ aggregation",
                "Extend",
                "Chỉ composition",
                "Chỉ database foreign key"
              ],
              "answer": 1,
              "explanation": "Extend mô tả phần mở rộng của use case cơ sở.",
              "id": "5.2-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 17,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "Tiền điều kiện của use case mô tả gì?",
              "options": [
                "Điều phải đúng trước khi luồng được thực hiện",
                "Kết quả cuối chắc chắn của mọi nhánh",
                "Danh sách mọi biến cục bộ",
                "Tên bộ xử lý"
              ],
              "answer": 0,
              "explanation": "Precondition xác định giả định trước khi use case diễn ra.",
              "id": "5.2-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 17,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            }
          ]
        },
        {
          "id": "5.3",
          "title": "Sơ đồ tuần tự và sơ đồ giao tiếp",
          "minutes": 10,
          "objectives": [
            "Đọc thứ tự thông điệp trên sequence diagram và communication diagram",
            "Xác định đối tượng nào phải cung cấp phương thức được gọi"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Hãy đọc **sơ đồ tuần tự (sequence diagram)** từ trên xuống dưới. Hàng trên cùng liệt kê các tác nhân và đối tượng. Đường dọc dưới mỗi đối tượng là đường sống (lifeline), còn thanh hẹp trên đường đó cho biết khoảng thời gian đối tượng đang xử lý (activation). Với một lời gọi phương thức, đầu mũi tên chỉ đối tượng nhận và thực hiện yêu cầu."
            },
            {
              "type": "bullets",
              "items": [
                "Với lời gọi đồng bộ, bên gửi chờ bên nhận xử lý xong. Với lời gọi bất đồng bộ, bên gửi có thể làm tiếp việc khác.",
                "Trong sơ đồ tuần tự, khung alt biểu diễn các nhánh lựa chọn, opt biểu diễn phần chỉ chạy khi thỏa điều kiện, còn loop biểu diễn phần lặp lại.",
                "Sơ đồ giao tiếp (communication diagram) nhấn mạnh liên kết giữa các đối tượng. Đọc các số trên thông điệp để biết thứ tự trao đổi."
              ]
            },
            {
              "type": "example",
              "title": "Ai cung cấp phương thức lấy hồ sơ?",
              "text": "Lễ tân chọn một bệnh nhân. Màn hình gửi yêu cầu viewPatient(id) cho bộ điều khiển. Sau khi kiểm tra quyền, bộ điều khiển gọi getRecord(id) trên kho hồ sơ. Mũi tên gọi getRecord đi tới kho hồ sơ, nên kho hồ sơ phải cung cấp phương thức này."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Đường sống (lifeline) mô tả một bên tham gia trong tình huống cụ thể. Sơ đồ lớp mô tả kiểu đối tượng. Để biết phương thức thuộc về ai, hãy xem bên nào nhận lời gọi."
            }
          ],
          "sources": [
            {
              "path": "Slide-28.pdf",
              "page": 24,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 25,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 26,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 28,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 58,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 59,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-30.pdf",
              "page": 23,
              "label": "Chương 7 · Thiết kế và hiện thực"
            }
          ],
          "checks": [
            {
              "stem": "Thời gian trong sequence diagram thường đi theo chiều nào?",
              "options": [
                "Từ phải sang trái trong mọi sơ đồ",
                "Theo bảng chữ cái",
                "Không có thứ tự",
                "Từ trên xuống dưới"
              ],
              "answer": 3,
              "explanation": "Thứ tự dọc biểu diễn diễn tiến tương tác.",
              "id": "5.3-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 24,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "A gửi lời gọi getRecord() đến B, phương thức được yêu cầu nằm ở đâu?",
              "options": [
                "Chỉ ở actor người dùng",
                "Không đối tượng nào",
                "Đối tượng nhận B",
                "Luôn ở A"
              ],
              "answer": 2,
              "explanation": "B cần cung cấp thao tác để phục vụ lời gọi.",
              "id": "5.3-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 24,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "Lifeline thể hiện điều gì?",
              "options": [
                "Số dòng mã",
                "Sự tham gia của một đối tượng hoặc actor theo thời gian",
                "Chỉ khóa chính cơ sở dữ liệu",
                "Chỉ quan hệ kế thừa"
              ],
              "answer": 1,
              "explanation": "Lifeline đi từ participant phía trên xuống dưới sơ đồ.",
              "id": "5.3-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 24,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "Communication diagram thường thể hiện thứ tự thông điệp bằng gì?",
              "options": [
                "Số thứ tự trên thông điệp",
                "Chỉ kích thước lớp",
                "Chỉ màu nền",
                "Không thể thể hiện thứ tự"
              ],
              "answer": 0,
              "explanation": "Sequence nhấn trục thời gian, communication dùng liên kết và đánh số.",
              "id": "5.3-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 24,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            }
          ]
        },
        {
          "id": "5.4",
          "title": "Sơ đồ lớp và các mối quan hệ",
          "minutes": 10,
          "objectives": [
            "Đọc số lượng đối tượng ở hai đầu một liên kết (multiplicity)",
            "Phân biệt kế thừa, kết tập (aggregation) và hợp thành (composition)"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**Sơ đồ lớp (class diagram)** mô tả thuộc tính, phương thức và quan hệ giữa các lớp. Mỗi lớp định nghĩa đặc điểm chung của một nhóm đối tượng. Liên kết (association) cho biết các đối tượng có quan hệ gì, còn bội số (multiplicity) cho biết có bao nhiêu đối tượng tham gia. Trong thiết kế, ngoài lớp lưu thông tin nghiệp vụ (entity), ta có thể cần lớp giao tiếp (boundary) và lớp điều phối xử lý (control)."
            },
            {
              "type": "table",
              "headers": [
                "Quan hệ",
                "Đặc điểm cần đọc"
              ],
              "rows": [
                [
                  "Association",
                  "Liên hệ tổng quát, xét tên vai trò và multiplicity ở mỗi đầu"
                ],
                [
                  "Generalization",
                  "Mũi tên tam giác rỗng hướng tới lớp tổng quát"
                ],
                [
                  "Aggregation",
                  "Quan hệ whole–part, phần có thể tồn tại độc lập với toàn thể"
                ],
                [
                  "Composition",
                  "Quan hệ sở hữu whole–part mạnh, phần thuộc về toàn thể với vòng đời gắn kết"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Đọc số lượng ở hai đầu liên kết",
              "text": "Xét liên kết Patient 1 —— 0..* Consultation. Từ một bệnh nhân, nhìn sang đầu Consultation. Ký hiệu 0..* cho biết người đó có thể chưa đi khám hoặc đã khám một hay nhiều lần. Đọc chiều ngược lại, mỗi lượt khám gắn với đúng một bệnh nhân."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Sơ đồ lớp còn có hành vi và quan hệ đối tượng. Sơ đồ cơ sở dữ liệu nhấn mạnh dữ liệu lưu trữ, bảng và quan hệ dữ liệu. Hai sơ đồ có thể liên hệ nhưng không thay thế máy móc cho nhau."
            }
          ],
          "sources": [
            {
              "path": "Slide-28.pdf",
              "page": 31,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 33,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 35,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 37,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 38,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 39,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            }
          ],
          "checks": [
            {
              "stem": "Tam giác rỗng trong generalization hướng tới đâu?",
              "options": [
                "Luôn lớp con",
                "Đối tượng ngẫu nhiên",
                "Actor cuối cùng",
                "Lớp tổng quát"
              ],
              "answer": 3,
              "explanation": "Mũi tên đi từ lớp chuyên biệt đến lớp tổng quát.",
              "id": "5.4-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 31,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "Quan hệ nào thường cho phép bộ phận tồn tại độc lập với tổng thể?",
              "options": [
                "Generalization",
                "Method call",
                "Aggregation",
                "Composition sở hữu mạnh"
              ],
              "answer": 2,
              "explanation": "Trong quan hệ kết tập (aggregation), một bộ phận vẫn có thể tồn tại sau khi tổng thể không còn.",
              "id": "5.4-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 31,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "Ký hiệu 0..* ở đầu Consultation cho biết mỗi bệnh nhân có thể có bao nhiêu lượt khám?",
              "options": [
                "Mỗi lượt khám có vô hạn bệnh nhân",
                "Từ 0 đến nhiều lượt khám, kể cả 1 lượt",
                "Bắt buộc đúng một lượt",
                "Không bao giờ có lượt khám"
              ],
              "answer": 1,
              "explanation": "Cận dưới 0 cho phép bệnh nhân chưa đi khám lần nào. Dấu * cho biết sơ đồ không đặt giới hạn trên.",
              "id": "5.4-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 31,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "Ngoài entity, thiết kế hệ thống hướng đối tượng thường cần gì?",
              "options": [
                "Boundary và control",
                "Chỉ thêm bảng dữ liệu trùng tên",
                "Chỉ hằng số toàn cục",
                "Chỉ tệp ảnh"
              ],
              "answer": 0,
              "explanation": "Slide lưu ý mô hình entity chưa bao gồm lớp giao tiếp và xử lý nghiệp vụ.",
              "id": "5.4-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 31,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            }
          ]
        },
        {
          "id": "5.5",
          "title": "Sơ đồ hoạt động, sơ đồ trạng thái và MDE",
          "minutes": 10,
          "objectives": [
            "Chọn sơ đồ hoạt động hoặc sơ đồ trạng thái theo câu hỏi cần giải đáp",
            "Phân biệt ba mức mô hình CIM, PIM và PSM"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Muốn biết một công việc đi qua những bước nào, hãy dùng **sơ đồ hoạt động (activity diagram)**. Các làn (swimlane) cho biết ai chịu trách nhiệm. Nút quyết định (decision) chọn nhánh theo điều kiện, còn fork và join tách rồi đồng bộ các luồng song song. Muốn biết một đối tượng phản ứng ra sao khi có sự kiện, hãy dùng **sơ đồ trạng thái (state diagram)**."
            },
            {
              "type": "example",
              "title": "Vì sao cùng nhấn Start mà lò vi sóng phản ứng khác nhau?",
              "text": "Khi cửa mở, lò bị khóa (Disabled) nên nhấn Start cũng không làm lò chạy. Khi cửa đã đóng và người dùng đã đặt thời gian, nhấn Start có thể đưa lò sang trạng thái hoạt động (Operation). Phản ứng phụ thuộc vào cả sự kiện lẫn trạng thái hiện tại."
            },
            {
              "type": "table",
              "headers": [
                "Mô hình trong MDA",
                "Mức quan tâm"
              ],
              "rows": [
                [
                  "CIM",
                  "Các khái niệm miền, chưa xét tính toán chi tiết"
                ],
                [
                  "PIM",
                  "Cấu trúc và hành vi độc lập nền tảng hiện thực"
                ],
                [
                  "PSM",
                  "Thêm chi tiết cho một nền tảng cụ thể"
                ]
              ]
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Trong kỹ nghệ hướng mô hình (MDE), nhóm dùng mô hình làm cơ sở để tạo ra chương trình. Khi đổi nền tảng, nhóm có thể phải xây dựng công cụ chuyển đổi mới hoặc bổ sung những chi tiết mà mô hình ban đầu chưa có."
            }
          ],
          "sources": [
            {
              "path": "Slide-28.pdf",
              "page": 41,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 42,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 45,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 48,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 51,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 53,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 60,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            },
            {
              "path": "Slide-28.pdf",
              "page": 61,
              "label": "Chương 5 · Mô hình hóa hệ thống"
            }
          ],
          "checks": [
            {
              "stem": "Muốn mô tả phản ứng của lò vi sóng theo sự kiện mở cửa, dùng gì?",
              "options": [
                "Chỉ sơ đồ triển khai",
                "Chỉ bảng tên lớp",
                "Chỉ header file",
                "State diagram"
              ],
              "answer": 3,
              "explanation": "State model thể hiện trạng thái và chuyển trạng thái do sự kiện.",
              "id": "5.5-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 41,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "Swimlane trong activity diagram thường dùng để làm gì?",
              "options": [
                "Đếm khóa chính",
                "Chỉ tạo màu sắc",
                "Phân chia trách nhiệm thực hiện hành động",
                "Đánh số phiên bản CPU"
              ],
              "answer": 2,
              "explanation": "Các lane nhóm hành động theo actor hoặc bộ phận chịu trách nhiệm.",
              "id": "5.5-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 41,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "PIM có đặc trưng nào?",
              "options": [
                "Chỉ mô tả lịch nhóm",
                "Độc lập nền tảng hiện thực",
                "Gắn duy nhất một chip",
                "Chỉ có mã máy"
              ],
              "answer": 1,
              "explanation": "Platform Independent Model chưa gắn chi tiết nền tảng cụ thể.",
              "id": "5.5-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 41,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            },
            {
              "stem": "Hạn chế của MDE được slide nêu là gì?",
              "options": [
                "Có thể tốn chi phí xây bộ chuyển đổi cho nền tảng mới",
                "Không bao giờ có mô hình",
                "Không dùng mức trừu tượng",
                "Mọi mô hình đều tự chạy"
              ],
              "answer": 0,
              "explanation": "Lợi ích sinh mã phải cân với chi phí công cụ và mức phù hợp của mô hình.",
              "id": "5.5-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-28.pdf",
                  "page": 41,
                  "label": "Chương 5 · Mô hình hóa hệ thống"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 6,
      "title": "Thiết kế kiến trúc",
      "english": "Architectural Design",
      "summary": "So sánh các cách chia hệ thống thành nhiều thành phần và xem mỗi lựa chọn ảnh hưởng ra sao đến hiệu năng, độ tin cậy và khả năng bảo trì.",
      "lessons": [
        {
          "id": "6.1",
          "title": "Chia mô-đun theo độ gắn kết và mức phụ thuộc",
          "minutes": 10,
          "objectives": [
            "Đánh giá độ gắn kết bên trong (cohesion) và mức phụ thuộc giữa các mô-đun (coupling)",
            "Giải thích một lựa chọn kiến trúc ảnh hưởng đến chất lượng như thế nào"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Khi thiết kế kiến trúc, nhóm quyết định hệ thống gồm những thành phần chính nào và chúng trao đổi dữ liệu ra sao. Các quyết định này ảnh hưởng đến tốc độ xử lý, khả năng duy trì dịch vụ và chi phí bảo trì. Khi chia mô-đun, hãy xét hai câu hỏi. Các phần bên trong có cùng phục vụ một nhiệm vụ không (**cohesion**)? Nếu sửa mô-đun này, ta phải sửa theo bao nhiêu mô-đun khác (**coupling**)?"
            },
            {
              "type": "table",
              "headers": [
                "Thuộc tính hoặc khái niệm",
                "Hướng thiết kế thường được slide gợi ý"
              ],
              "rows": [
                [
                  "Performance",
                  "Đặt thao tác quan trọng gần nhau, giảm giao tiếp tốn kém"
                ],
                [
                  "Availability",
                  "Thành phần dự phòng và cơ chế chịu lỗi"
                ],
                [
                  "Maintainability",
                  "Thành phần nhỏ, có thể thay thế qua giao diện ổn định"
                ],
                [
                  "Cohesion",
                  "Mức liên hệ giữa các phần tử bên trong một module, mong muốn cao"
                ],
                [
                  "Coupling",
                  "Mức phụ thuộc hoặc giao tiếp giữa module, mong muốn thấp"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Nên đặt hàm kiểm tra email ở đâu?",
              "text": "Nhóm có thể gom các hàm theo dữ liệu như Email và Name, hoặc theo thao tác như Extractor và Checker. Hãy thử thay đổi quy tắc kiểm tra email rồi xem phải sửa bao nhiêu mô-đun. Nếu các hàm liên quan nằm cùng nơi và ít ảnh hưởng đến phần khác, thiết kế dễ bảo trì hơn."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Các thuộc tính có thể đánh đổi. Gộp thành phần để giảm giao tiếp có thể làm khó thay thế. Khi chọn kiến trúc, phải gắn lập luận với yêu cầu ưu tiên của đề."
            }
          ],
          "sources": [
            {
              "path": "Slide-29.pdf",
              "page": 3,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 4,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 6,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 10,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 13,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-36.pdf",
              "page": 2,
              "label": "Độ kết dính và mức phụ thuộc"
            },
            {
              "path": "Slide-36.pdf",
              "page": 5,
              "label": "Độ kết dính và mức phụ thuộc"
            },
            {
              "path": "Slide-36.pdf",
              "page": 7,
              "label": "Độ kết dính và mức phụ thuộc"
            }
          ],
          "checks": [
            {
              "stem": "Cohesion nói về mối liên hệ ở đâu?",
              "options": [
                "Chỉ giữa khách hàng và nhà cung cấp",
                "Chỉ giữa các phiên bản hệ điều hành",
                "Bên trong một module",
                "Chỉ giữa hai máy chủ"
              ],
              "answer": 2,
              "explanation": "Cohesion phản ánh mức gắn kết các phần tử của module.",
              "id": "6.1-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 3,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            },
            {
              "stem": "Mục tiêu phân rã module thường là gì?",
              "options": [
                "Mọi thứ là biến toàn cục",
                "Cohesion cao và coupling thấp",
                "Cohesion thấp và coupling cao",
                "Không có giao diện"
              ],
              "answer": 1,
              "explanation": "Thiết kế nên gom trách nhiệm liên quan và giảm phụ thuộc không cần thiết.",
              "id": "6.1-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 3,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            },
            {
              "stem": "Cách nào giúp dịch vụ duy trì hoạt động khi một thành phần bị lỗi?",
              "options": [
                "Thành phần dự phòng và chịu lỗi",
                "Bỏ mọi cơ chế phục hồi",
                "Tăng phụ thuộc vào một tiến trình duy nhất",
                "Chỉ đổi tên lớp"
              ],
              "answer": 0,
              "explanation": "Khi một thành phần gặp sự cố, bộ phận dự phòng có thể tiếp quản để dịch vụ tiếp tục hoạt động.",
              "id": "6.1-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 3,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            },
            {
              "stem": "Vì sao khi chọn kiến trúc, nhóm phải cân nhắc sự đánh đổi giữa các tiêu chí chất lượng?",
              "options": [
                "Vì chỉ có một kiến trúc đúng cho mọi bài",
                "Vì mọi sơ đồ có cùng hiệu năng",
                "Vì yêu cầu phi chức năng không quan trọng",
                "Các thuộc tính chất lượng có thể tác động ngược nhau"
              ],
              "answer": 3,
              "explanation": "Ví dụ giảm giao tiếp bằng thành phần lớn có thể làm khó bảo trì.",
              "id": "6.1-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 3,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            }
          ]
        },
        {
          "id": "6.2",
          "title": "Mô hình 4+1, MVC và kiến trúc phân tầng",
          "minutes": 10,
          "objectives": [
            "Xác định góc nhìn nào mô tả mã nguồn, tiến trình hoặc nơi triển khai",
            "Phân công trách nhiệm cho Model, View và Controller"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Sơ đồ lớp giúp ta hiểu cấu trúc chương trình, nhưng khó cho biết chương trình chạy trên máy nào. Vì vậy, mô hình **4+1** mô tả kiến trúc từ bốn góc nhìn và dùng các kịch bản sử dụng để liên kết chúng. Trong mỗi thiết kế, nhóm có thể phối hợp nhiều mẫu kiến trúc (architectural pattern) nếu hiểu rõ vấn đề cần giải quyết và chi phí của từng lựa chọn."
            },
            {
              "type": "table",
              "headers": [
                "Góc nhìn",
                "Nội dung"
              ],
              "rows": [
                [
                  "Logical",
                  "Các khái niệm và lớp chính"
                ],
                [
                  "Process",
                  "Tiến trình lúc chạy và cách tương tác"
                ],
                [
                  "Development",
                  "Tổ chức module, package và component phục vụ phát triển"
                ],
                [
                  "Physical",
                  "Phần cứng và phân bố phần mềm"
                ],
                [
                  "Scenarios +1",
                  "Use case kết nối các góc nhìn"
                ]
              ]
            },
            {
              "type": "bullets",
              "items": [
                "MVC tách Model quản lý dữ liệu và hành vi nghiệp vụ, View trình bày, Controller xử lý tương tác và điều phối. Phù hợp nhiều cách trình bày cùng dữ liệu.",
                "Layered architecture nhóm chức năng theo tầng, tầng dưới cung cấp dịch vụ cho tầng trên. Giữ giao diện giúp thay thế tầng.",
                "MVC có thể tăng mã cho bài toán đơn giản. Layered có thể tăng độ trễ do yêu cầu đi qua nhiều tầng."
              ]
            },
            {
              "type": "example",
              "title": "Ứng dụng đặt lịch",
              "text": "Giao diện lịch là View, bộ xử lý thao tác đặt hẹn là Controller, dữ liệu và quy tắc hẹn thuộc Model. Hệ thống đồng thời có thể chia tầng trình bày, nghiệp vụ và truy cập dữ liệu."
            }
          ],
          "sources": [
            {
              "path": "Slide-29.pdf",
              "page": 15,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 17,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 18,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 20,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 21,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 23,
              "label": "Chương 6 · Thiết kế kiến trúc"
            }
          ],
          "checks": [
            {
              "stem": "Physical view tập trung vào gì?",
              "options": [
                "Chỉ user story",
                "Chỉ định dạng email",
                "Phần cứng và nơi triển khai thành phần",
                "Chỉ các lớp khái niệm"
              ],
              "answer": 2,
              "explanation": "Physical view liên hệ phần mềm với tài nguyên phần cứng.",
              "id": "6.2-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 15,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            },
            {
              "stem": "Trong MVC, thành phần nào quản lý cách dữ liệu hiển thị?",
              "options": [
                "Database driver",
                "View",
                "Model duy nhất",
                "Compiler"
              ],
              "answer": 1,
              "explanation": "View định nghĩa và quản lý cách trình bày.",
              "id": "6.2-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 15,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            },
            {
              "stem": "Trong MVC, Controller thường làm gì?",
              "options": [
                "Xử lý tương tác và điều phối yêu cầu",
                "Lưu mọi bản sao lưu đĩa",
                "Chỉ quản lý khóa chính",
                "Chỉ cấp phát RAM"
              ],
              "answer": 0,
              "explanation": "Controller tiếp nhận tương tác và chuyển đến Model hoặc View.",
              "id": "6.2-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 15,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            },
            {
              "stem": "Một nhược điểm của layered architecture là gì?",
              "options": [
                "Không thể chia trách nhiệm",
                "Không có giao diện giữa tầng",
                "Luôn cấm tái sử dụng",
                "Chi phí xử lý qua nhiều tầng"
              ],
              "answer": 3,
              "explanation": "Slide nêu hiệu năng có thể giảm do nhiều mức diễn giải yêu cầu.",
              "id": "6.2-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 15,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            }
          ]
        },
        {
          "id": "6.3",
          "title": "Kho dữ liệu chung, máy khách – máy chủ và chuỗi xử lý",
          "minutes": 10,
          "objectives": [
            "Nhận diện Repository, Client–Server và Pipe-and-Filter qua luồng dữ liệu",
            "Dự đoán ảnh hưởng khi một thành phần gặp sự cố"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Repository dùng kho dữ liệu trung tâm để các thành phần chia sẻ thông tin. Client–server cung cấp chức năng qua các dịch vụ, client gửi yêu cầu đến server. Pipe-and-filter chia xử lý thành các bước biến đổi dữ liệu, đầu ra bước trước đi vào bước sau. Chọn mẫu cần bám dạng trao đổi dữ liệu và yêu cầu của hệ thống."
            },
            {
              "type": "table",
              "headers": [
                "Mẫu",
                "Điểm thuận lợi",
                "Hạn chế cần nhớ"
              ],
              "rows": [
                [
                  "Repository",
                  "Quản lý và chia sẻ dữ liệu nhất quán tại một nơi",
                  "Kho trung tâm có thể là điểm lỗi tập trung"
                ],
                [
                  "Client–server",
                  "Phân phối dịch vụ qua mạng và tái sử dụng dịch vụ chung",
                  "Phụ thuộc mạng, server và tổ chức quản lý"
                ],
                [
                  "Pipe-and-filter",
                  "Dễ ghép các bước biến đổi, thêm hoặc tái dùng bước",
                  "Phải thống nhất định dạng truyền dữ liệu giữa các bước"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Một công cụ lập trình có thể dùng nhiều kiểu kiến trúc",
              "text": "Khi biên dịch, mã nguồn lần lượt đi qua các bước phân tích và sinh mã. Đây là chuỗi xử lý (Pipe-and-Filter). Khi trình soạn thảo và công cụ tìm kiếm cùng dùng một kho thông tin về dự án, chúng đang chia sẻ dữ liệu theo kiểu Repository."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Hãy xem các thành phần trao đổi với nhau bằng cách nào. Chúng cùng đọc và ghi một kho dữ liệu, gửi yêu cầu cho máy chủ hay chuyển kết quả từ bước này sang bước kế tiếp?"
            }
          ],
          "sources": [
            {
              "path": "Slide-29.pdf",
              "page": 25,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 26,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 28,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 30,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 44,
              "label": "Chương 6 · Thiết kế kiến trúc"
            }
          ],
          "checks": [
            {
              "stem": "Các công cụ cùng đọc và ghi một kho thiết kế trung tâm gợi mẫu nào?",
              "options": [
                "Chỉ inheritance",
                "Chỉ class invariant",
                "Repository",
                "Chỉ pipe-and-filter"
              ],
              "answer": 2,
              "explanation": "Repository giúp thành phần chia sẻ dữ liệu qua kho chung.",
              "id": "6.3-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 25,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            },
            {
              "stem": "Rủi ro của kho trung tâm không có dự phòng là gì?",
              "options": [
                "Luôn không cần quản lý",
                "Điểm lỗi tập trung",
                "Không thể chia sẻ dữ liệu",
                "Không có thành phần nào đọc được"
              ],
              "answer": 1,
              "explanation": "Nếu kho lỗi, nhiều thành phần có thể bị ảnh hưởng.",
              "id": "6.3-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 25,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            },
            {
              "stem": "Các bước biến đổi dữ liệu độc lập nối thành chuỗi gợi mẫu nào?",
              "options": [
                "Pipe-and-filter",
                "Chỉ MVC View",
                "Chỉ actor generalization",
                "Chỉ layered security"
              ],
              "answer": 0,
              "explanation": "Filter biến đổi dữ liệu, pipe chuyển dữ liệu giữa các bước.",
              "id": "6.3-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 25,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            },
            {
              "stem": "Những yếu tố nào ảnh hưởng đến hiệu năng của kiến trúc máy khách – máy chủ?",
              "options": [
                "Chỉ kiểu chữ trên slide",
                "Chỉ số màu giao diện",
                "Không có yếu tố ngoài client",
                "Độ trễ, độ ổn định của mạng và khả năng xử lý của máy chủ"
              ],
              "answer": 3,
              "explanation": "Yêu cầu phải đi qua mạng trước khi máy chủ xử lý và gửi kết quả về. Cả hai khâu đều có thể làm tăng thời gian chờ.",
              "id": "6.3-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 25,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            }
          ]
        },
        {
          "id": "6.4",
          "title": "Kiến trúc ứng dụng web và trình biên dịch",
          "minutes": 10,
          "objectives": [
            "Lần theo một yêu cầu từ trình duyệt đến cơ sở dữ liệu",
            "Phân biệt các bước phân tích từ vựng, cú pháp, ngữ nghĩa và sinh mã"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Kiến trúc chung của một loại ứng dụng giúp nhóm biết cần xem xét những thành phần nào khi bắt đầu thiết kế. Với ứng dụng web xử lý giao dịch, một yêu cầu thường đi qua máy chủ web, máy chủ ứng dụng rồi đến cơ sở dữ liệu. Với trình biên dịch, đầu vào là mã nguồn. Chương trình tách mã thành các đơn vị từ vựng, kiểm tra cú pháp và ngữ nghĩa rồi sinh mã đích. Bảng ký hiệu (symbol table) lưu thông tin về tên biến, lớp và các thực thể trong chương trình."
            },
            {
              "type": "table",
              "headers": [
                "Thành phần",
                "Nhiệm vụ"
              ],
              "rows": [
                [
                  "Web server",
                  "Giao tiếp với người dùng qua trình duyệt"
                ],
                [
                  "Application server",
                  "Thực hiện logic ứng dụng và yêu cầu xử lý thông tin"
                ],
                [
                  "Database server",
                  "Lưu trữ, truy xuất và quản lý giao dịch dữ liệu"
                ],
                [
                  "Lexical analyzer",
                  "Nhận diện token của ngôn ngữ đầu vào"
                ],
                [
                  "Syntax / semantic analyzer",
                  "Kiểm tra cấu trúc cú pháp / tính hợp nghĩa theo quy tắc ngôn ngữ"
                ],
                [
                  "Code generator",
                  "Sinh biểu diễn mã đích từ cấu trúc trung gian"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Từ lúc nhấn “Đăng ký môn” đến khi có kết quả",
              "text": "Máy chủ web nhận yêu cầu từ trình duyệt. Máy chủ ứng dụng kiểm tra sinh viên đã học môn tiên quyết chưa và lớp còn chỗ không. Nếu đủ điều kiện, hệ thống ghi thông tin đăng ký vào cơ sở dữ liệu rồi trả kết quả về trình duyệt."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Layer là cách phân chia trách nhiệm trong thiết kế. Tier nói đến cách bố trí các phần khi triển khai. Nhiều tầng logic có thể cùng chạy trên một máy."
            }
          ],
          "sources": [
            {
              "path": "Slide-29.pdf",
              "page": 33,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 34,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 35,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 36,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 38,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 40,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 41,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 43,
              "label": "Chương 6 · Thiết kế kiến trúc"
            }
          ],
          "checks": [
            {
              "stem": "Kiến trúc ứng dụng khái quát hữu ích như thế nào?",
              "options": [
                "Thay thế toàn bộ kiểm thử",
                "Chỉ dùng đặt tên dự án",
                "Gợi ý cấu trúc ban đầu và những điểm cần kiểm tra khi thiết kế",
                "Đảm bảo bỏ được mọi yêu cầu"
              ],
              "answer": 2,
              "explanation": "Kiến trúc chung giúp so sánh, tổ chức và tái sử dụng thiết kế.",
              "id": "6.4-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 33,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            },
            {
              "stem": "Thành phần thường hiện thực logic nghiệp vụ trong web nhiều tier là gì?",
              "options": [
                "Chỉ DNS cache",
                "Application server",
                "Chỉ màn hình người dùng",
                "Chỉ bàn phím"
              ],
              "answer": 1,
              "explanation": "Web server xử lý giao tiếp, application server thực hiện logic ứng dụng.",
              "id": "6.4-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 33,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            },
            {
              "stem": "Bộ phân tích cú pháp chủ yếu kiểm tra gì?",
              "options": [
                "Cấu trúc theo ngữ pháp ngôn ngữ",
                "Chỉ tuổi của người lập trình",
                "Chỉ tên máy chủ",
                "Chỉ chiều cao cửa sổ"
              ],
              "answer": 0,
              "explanation": "Syntax analyzer kiểm tra quy tắc cấu trúc câu lệnh.",
              "id": "6.4-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 33,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            },
            {
              "stem": "Symbol table lưu loại thông tin nào?",
              "options": [
                "Chỉ ảnh biểu tượng",
                "Chỉ địa chỉ mạng người dùng",
                "Chỉ lịch trực hệ thống",
                "Thông tin về tên biến, lớp và các thực thể"
              ],
              "answer": 3,
              "explanation": "Bảng ký hiệu hỗ trợ phân tích tên và ngữ nghĩa trong trình biên dịch.",
              "id": "6.4-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-29.pdf",
                  "page": 33,
                  "label": "Chương 6 · Thiết kế kiến trúc"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 7,
      "title": "Thiết kế và hiện thực",
      "english": "Design and Implementation",
      "summary": "Từ sơ đồ lớp đến mã nguồn, học cách phân chia trách nhiệm, viết mã dễ sửa và ghép các thành phần thành một hệ thống.",
      "lessons": [
        {
          "id": "7.1",
          "title": "Thiết kế hướng đối tượng và giao diện lập trình",
          "minutes": 10,
          "objectives": [
            "Tìm các lớp và trách nhiệm của từng lớp từ một tình huống sử dụng",
            "Mô tả giao diện để các nhóm có thể phát triển song song"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Để thiết kế hướng đối tượng, hãy bắt đầu từ bối cảnh sử dụng và những việc người dùng cần làm. Sau khi phác thảo kiến trúc, nhóm tìm các đối tượng chính, phân công trách nhiệm và mô tả cách chúng giao tiếp. Có thể bắt đầu từ danh từ trong yêu cầu, thiết bị có thật hoặc từng bước của một kịch bản. Trong lúc lập trình, nhóm vẫn có thể điều chỉnh thiết kế."
            },
            {
              "type": "bullets",
              "items": [
                "Mô hình tĩnh nêu lớp và quan hệ. Mô hình động nêu tương tác hoặc chuyển trạng thái. Package nhóm các lớp liên quan ở mức logic.",
                "Interface xác định dịch vụ mà thành phần khác có thể dùng và che giấu biểu diễn bên trong. Đặc tả rõ interface giúp nhiều nhóm triển khai song song.",
                "Trạm thời tiết có thể gồm WeatherStation, WeatherData và các cảm biến. WeatherData đóng gói dữ liệu đã tổng hợp, cảm biến phản ánh đối tượng miền."
              ]
            },
            {
              "type": "example",
              "title": "Từ yêu cầu báo cáo thời tiết đến thiết kế lớp",
              "text": "Khi được yêu cầu báo cáo thời tiết, WeatherStation tiếp nhận yêu cầu và lấy số liệu đã tổng hợp từ WeatherData. Sơ đồ tuần tự cho thấy hai đối tượng gọi nhau theo thứ tự nào. Từ đó, nhóm ghi các phương thức cần có vào sơ đồ lớp."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Lớp thiết kế không nhất thiết tương ứng một–một với danh từ trong yêu cầu. Cần kiểm tra trách nhiệm, quan hệ và tính gắn kết."
            }
          ],
          "sources": [
            {
              "path": "Slide-30.pdf",
              "page": 3,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 6,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 15,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 16,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 18,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 20,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 22,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 27,
              "label": "Chương 7 · Thiết kế và hiện thực"
            }
          ],
          "checks": [
            {
              "stem": "Có một công thức luôn đúng để tìm mọi lớp không?",
              "options": [
                "Có, chỉ dùng tên bảng dữ liệu",
                "Không, cần phối hợp các cách phân tích",
                "Có, lấy tất cả danh từ làm lớp",
                "Có, mỗi dòng mã là một lớp"
              ],
              "answer": 1,
              "explanation": "Một danh từ trong yêu cầu có thể là lớp, thuộc tính hoặc chỉ là một chi tiết của tình huống. Cần xem thêm trách nhiệm và quan hệ của nó.",
              "id": "7.1-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 3,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            },
            {
              "stem": "Vì sao cần đặc tả interface rõ ràng?",
              "options": [
                "Để các thành phần có thể được thiết kế và triển khai song song",
                "Để lộ mọi biến riêng",
                "Để bỏ kiểm thử tích hợp",
                "Để mọi lời gọi dùng biến toàn cục"
              ],
              "answer": 0,
              "explanation": "Interface là hợp đồng giao tiếp giữa các phần.",
              "id": "7.1-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 3,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            },
            {
              "stem": "Package trong mô hình UML thường biểu diễn gì?",
              "options": [
                "Chỉ một CPU",
                "Chỉ một người dùng",
                "Chỉ một bản ghi",
                "Nhóm logic các lớp hoặc đối tượng liên quan"
              ],
              "answer": 3,
              "explanation": "Package hỗ trợ tổ chức subsystem ở mức logic.",
              "id": "7.1-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 3,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            },
            {
              "stem": "WeatherData trong ví dụ trạm thời tiết chủ yếu làm gì?",
              "options": [
                "Chỉ vẽ màu giao diện",
                "Chỉ quản lý tiền lương",
                "Đóng gói dữ liệu thời tiết đã tổng hợp",
                "Thay thế mọi cảm biến vật lý"
              ],
              "answer": 2,
              "explanation": "Object này chứa dữ liệu tổng hợp từ thiết bị đo.",
              "id": "7.1-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 3,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            }
          ]
        },
        {
          "id": "7.2",
          "title": "Lớp, đối tượng và quản lý bộ nhớ trong C++",
          "minutes": 10,
          "objectives": [
            "Giải thích cách đóng gói giúp bảo vệ dữ liệu bên trong đối tượng",
            "Ghép đúng new với delete và new[] với delete[]"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Một **lớp (class)** mô tả dữ liệu và hành vi chung. Mỗi **đối tượng (object)** là một thể hiện cụ thể của lớp. Chẳng hạn, hai đồng hồ cùng thuộc lớp Time nhưng có thể chỉ hai giờ khác nhau. Đóng gói (encapsulation) đặt dữ liệu và các phương thức xử lý dữ liệu vào cùng một đơn vị. Để che giấu chi tiết cài đặt (information hiding), lớp có thể giữ dữ liệu ở phạm vi private và cung cấp các hàm public để đọc, kiểm tra hoặc cập nhật giá trị."
            },
            {
              "type": "table",
              "headers": [
                "Cấu trúc C++",
                "Ý nghĩa"
              ],
              "rows": [
                [
                  "Time t;",
                  "Tạo object tự động trong phạm vi chứa khai báo"
                ],
                [
                  "Time* p = new Time;",
                  "Cấp phát động và gọi constructor"
                ],
                [
                  "delete p;",
                  "Hủy object được cấp bằng new phù hợp và giải phóng vùng nhớ"
                ],
                [
                  "new int[10] / delete[] p",
                  "Cấp phát / giải phóng mảng động tương ứng"
                ],
                [
                  "Time::setTime(...)",
                  "Định nghĩa phương thức ngoài thân lớp bằng scope resolution"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Vì sao không thể đặt số phút bằng 90?",
              "text": "Lớp Time giữ giờ, phút và giây ở phạm vi private. Mã bên ngoài phải gọi setTime() để đổi giờ. Hàm này có thể từ chối giá trị 90 vì số phút chỉ được phép từ 0 đến 59. Hàm khởi tạo cũng cần bảo đảm đối tượng hợp lệ ngay từ đầu."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Sau khi gọi delete, việc đọc hoặc ghi vào vùng nhớ vừa giải phóng dẫn đến hành vi không xác định (undefined behavior) trong C++. Dù ví dụ ở trang 28–29 của OOP Pt1 in ra một giá trị, lần chạy khác có thể cho kết quả khác hoặc gặp lỗi."
            }
          ],
          "sources": [
            {
              "path": "Slide-34.pdf",
              "page": 3,
              "label": "Lập trình hướng đối tượng, phần 1"
            },
            {
              "path": "Slide-34.pdf",
              "page": 7,
              "label": "Lập trình hướng đối tượng, phần 1"
            },
            {
              "path": "Slide-34.pdf",
              "page": 10,
              "label": "Lập trình hướng đối tượng, phần 1"
            },
            {
              "path": "Slide-34.pdf",
              "page": 12,
              "label": "Lập trình hướng đối tượng, phần 1"
            },
            {
              "path": "Slide-34.pdf",
              "page": 17,
              "label": "Lập trình hướng đối tượng, phần 1"
            },
            {
              "path": "Slide-34.pdf",
              "page": 18,
              "label": "Lập trình hướng đối tượng, phần 1"
            },
            {
              "path": "Slide-34.pdf",
              "page": 21,
              "label": "Lập trình hướng đối tượng, phần 1"
            },
            {
              "path": "Slide-34.pdf",
              "page": 25,
              "label": "Lập trình hướng đối tượng, phần 1"
            },
            {
              "path": "Slide-34.pdf",
              "page": 28,
              "label": "Lập trình hướng đối tượng, phần 1"
            }
          ],
          "checks": [
            {
              "stem": "Object là gì so với class?",
              "options": [
                "Chỉ một chương trình dịch",
                "Một thể hiện cụ thể của class",
                "Luôn là tên khác của phương thức",
                "Chỉ một header file"
              ],
              "answer": 1,
              "explanation": "Một class có thể tạo nhiều object.",
              "id": "7.2-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-34.pdf",
                  "page": 3,
                  "label": "Lập trình hướng đối tượng, phần 1"
                }
              ]
            },
            {
              "stem": "Getter và setter có thể giúp gì?",
              "options": [
                "Kiểm soát truy cập và kiểm tra giá trị",
                "Bắt buộc công khai mọi biến",
                "Loại bỏ mọi invariant",
                "Luôn bỏ qua validation"
              ],
              "answer": 0,
              "explanation": "Access functions có thể kiểm tra và chuyển đổi dữ liệu.",
              "id": "7.2-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-34.pdf",
                  "page": 3,
                  "label": "Lập trình hướng đối tượng, phần 1"
                }
              ]
            },
            {
              "stem": "Bộ nhớ được cấp bằng new int[10] nên được giải phóng thế nào?",
              "options": [
                "delete đơn cho mảng",
                "Không bao giờ cần giải phóng",
                "Ghi đè con trỏ là đủ",
                "delete[] với con trỏ tương ứng"
              ],
              "answer": 3,
              "explanation": "Cấp phát mảng bằng new[] cần ghép với delete[].",
              "id": "7.2-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-34.pdf",
                  "page": 3,
                  "label": "Lập trình hướng đối tượng, phần 1"
                }
              ]
            },
            {
              "stem": "Sau khi gọi delete, có thể tiếp tục dùng con trỏ cũ để ghi vào vùng nhớ vừa giải phóng một cách an toàn không?",
              "options": [
                "Có, nếu số mới nhỏ",
                "Có, nếu chương trình chạy một lần",
                "Không, vì đây là hành vi không xác định (undefined behavior)",
                "Có, vì địa chỉ còn in ra được"
              ],
              "answer": 2,
              "explanation": "Sau khi giải phóng, chương trình không còn quyền sử dụng vùng nhớ đó qua con trỏ cũ.",
              "id": "7.2-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-34.pdf",
                  "page": 3,
                  "label": "Lập trình hướng đối tượng, phần 1"
                }
              ]
            }
          ]
        },
        {
          "id": "7.3",
          "title": "Khởi tạo, hủy đối tượng và kế thừa trong C++",
          "minutes": 10,
          "objectives": [
            "Dự đoán thứ tự gọi constructor và destructor khi có kế thừa",
            "Phân biệt hàm const, thành viên static, nạp chồng và ghi đè"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Trong C++, **hàm khởi tạo (constructor)** thiết lập trạng thái ban đầu cho đối tượng. Một lớp có thể có nhiều hàm khởi tạo với danh sách tham số khác nhau. Hàm gọi được mà không cần truyền đối số là hàm khởi tạo mặc định. Thành viên const thường được khởi tạo trong danh sách khởi tạo thành viên. Khi đối tượng kết thúc vòng đời, **hàm hủy (destructor)** chịu trách nhiệm giải phóng những tài nguyên mà đối tượng sở hữu."
            },
            {
              "type": "table",
              "headers": [
                "Khái niệm",
                "Điểm cần nhớ"
              ],
              "rows": [
                [
                  "const member function",
                  "Cam kết không thay đổi trạng thái thông thường của object qua this"
                ],
                [
                  "Public inheritance",
                  "Diễn tả quan hệ chuyên biệt kiểu is-a"
                ],
                [
                  "Private member",
                  "Lớp dẫn xuất không được truy cập trực tiếp chỉ vì có kế thừa"
                ],
                [
                  "Protected member",
                  "Có thể truy cập trong lớp và lớp dẫn xuất theo quy tắc ngôn ngữ"
                ],
                [
                  "Khởi tạo / hủy",
                  "Dựng phần lớp cơ sở trước lớp dẫn xuất, hủy theo thứ tự ngược lại"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Static member thuộc về lớp và được chia sẻ giữa các object theo quy tắc ngôn ngữ, khác thuộc tính instance của từng object. Khi đọc ví dụ C++, còn cần phân biệt overload theo danh sách tham số, hiding khi che tên trong lớp dẫn xuất và override của phương thức virtual. Bảng nội dung OOP Pt2 có nêu static class members nhưng tập slide không triển khai riêng thành một phần chi tiết."
            },
            {
              "type": "example",
              "title": "Lớp nào được khởi tạo trước?",
              "text": "Giả sử B kế thừa A và C kế thừa B. Khi tạo đối tượng C, chương trình lần lượt khởi tạo phần A, rồi B, rồi C. Khi hủy đối tượng, thứ tự đảo ngược thành C → B → A."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Khi hai hàm cùng tên, hãy xem chúng thuộc lớp nào và nhận tham số gì. Nạp chồng (overload) dùng các danh sách tham số khác nhau trong cùng phạm vi. Khai báo ở lớp con có thể che tên ở lớp cha (hiding). Muốn ghi đè (override), hàm ở lớp cơ sở phải là hàm ảo và hàm ở lớp con phải có chữ ký phù hợp."
            }
          ],
          "sources": [
            {
              "path": "Slide-35.pdf",
              "page": 4,
              "label": "Lập trình hướng đối tượng, phần 2"
            },
            {
              "path": "Slide-35.pdf",
              "page": 6,
              "label": "Lập trình hướng đối tượng, phần 2"
            },
            {
              "path": "Slide-35.pdf",
              "page": 8,
              "label": "Lập trình hướng đối tượng, phần 2"
            },
            {
              "path": "Slide-35.pdf",
              "page": 13,
              "label": "Lập trình hướng đối tượng, phần 2"
            },
            {
              "path": "Slide-35.pdf",
              "page": 18,
              "label": "Lập trình hướng đối tượng, phần 2"
            },
            {
              "path": "Slide-35.pdf",
              "page": 20,
              "label": "Lập trình hướng đối tượng, phần 2"
            },
            {
              "path": "Slide-35.pdf",
              "page": 30,
              "label": "Lập trình hướng đối tượng, phần 2"
            },
            {
              "path": "Slide-35.pdf",
              "page": 33,
              "label": "Lập trình hướng đối tượng, phần 2"
            },
            {
              "path": "Slide-35.pdf",
              "page": 39,
              "label": "Lập trình hướng đối tượng, phần 2"
            }
          ],
          "checks": [
            {
              "stem": "Default constructor có đặc điểm gì?",
              "options": [
                "Chỉ chạy khi delete",
                "Gọi được mà không cần cung cấp đối số",
                "Luôn phải có đúng ba tham số",
                "Luôn trả về int"
              ],
              "answer": 1,
              "explanation": "Constructor có đối số mặc định cho tất cả tham số cũng có thể gọi không đối số.",
              "id": "7.3-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-35.pdf",
                  "page": 4,
                  "label": "Lập trình hướng đối tượng, phần 2"
                }
              ]
            },
            {
              "stem": "Lớp dẫn xuất có trực tiếp truy cập private member của lớp cơ sở không?",
              "options": [
                "Không, cần qua giao diện được phép",
                "Luôn có thể",
                "Chỉ cần đổi tên biến",
                "Có nếu object ở heap"
              ],
              "answer": 0,
              "explanation": "Private vẫn được bảo vệ trước truy cập trực tiếp từ lớp dẫn xuất.",
              "id": "7.3-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-35.pdf",
                  "page": 4,
                  "label": "Lập trình hướng đối tượng, phần 2"
                }
              ]
            },
            {
              "stem": "Nếu C kế thừa B và B kế thừa A, các hàm khởi tạo chạy theo thứ tự nào khi tạo đối tượng C?",
              "options": [
                "C rồi B rồi A",
                "B rồi A rồi C",
                "Ngẫu nhiên trong mọi lần chạy",
                "A rồi B rồi C"
              ],
              "answer": 3,
              "explanation": "Phần cơ sở được xây trước phần dẫn xuất.",
              "id": "7.3-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-35.pdf",
                  "page": 4,
                  "label": "Lập trình hướng đối tượng, phần 2"
                }
              ]
            },
            {
              "stem": "Destructor thông thường có đặc điểm nào?",
              "options": [
                "Luôn trả về object mới",
                "Chỉ tồn tại cho lớp abstract",
                "Không nhận tham số và không overload theo tham số",
                "Có thể nhận tùy ý ba tham số"
              ],
              "answer": 2,
              "explanation": "Destructor có tên dạng ~ClassName và phục vụ kết thúc vòng đời.",
              "id": "7.3-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-35.pdf",
                  "page": 4,
                  "label": "Lập trình hướng đối tượng, phần 2"
                }
              ]
            }
          ]
        },
        {
          "id": "7.4",
          "title": "Mẫu thiết kế và cách hoạt động của Observer",
          "minutes": 10,
          "objectives": [
            "Chọn mẫu thiết kế (design pattern) phù hợp với vấn đề cụ thể",
            "Giải thích cách nhiều màn hình cùng cập nhật khi dữ liệu thay đổi"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**Mẫu thiết kế (design pattern)** mô tả một cách giải quyết vấn đề thường gặp. Để hiểu một mẫu, hãy nhớ tên, vấn đề, cách giải và hệ quả khi áp dụng. Với **Observer**, một đối tượng giữ dữ liệu (Subject) cho phép nhiều đối tượng khác đăng ký theo dõi. Mỗi khi dữ liệu thay đổi, Subject thông báo cho những bên đã đăng ký để họ tự cập nhật."
            },
            {
              "type": "table",
              "headers": [
                "Pattern",
                "Tình huống nhận diện"
              ],
              "rows": [
                [
                  "Observer",
                  "Nhiều cách hiển thị cần cập nhật khi trạng thái chung thay đổi"
                ],
                [
                  "Façade",
                  "Cung cấp giao diện đơn giản cho nhóm đối tượng hoặc subsystem phức tạp"
                ],
                [
                  "Iterator",
                  "Duyệt collection qua một cách truy cập chung, che giấu cấu trúc lưu trữ"
                ],
                [
                  "Decorator",
                  "Bổ sung trách nhiệm cho object linh hoạt lúc chạy"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Một cảm biến cập nhật hai màn hình",
              "text": "Bảng số và biểu đồ đều đăng ký theo dõi WeatherData. Khi nhiệt độ thay đổi, WeatherData thông báo cho cả hai qua phương thức update(). Mỗi màn hình tự quyết định cách hiển thị nhiệt độ mới."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Observer giảm phụ thuộc vào lớp hiển thị cụ thể nhưng có thể sinh nhiều lần cập nhật hoặc cập nhật không cần thiết. Đề hỏi hệ quả cần xem cả lợi ích và chi phí."
            }
          ],
          "sources": [
            {
              "path": "Slide-30.pdf",
              "page": 30,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 31,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 33,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 34,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 37,
              "label": "Chương 7 · Thiết kế và hiện thực"
            }
          ],
          "checks": [
            {
              "stem": "Khi mô tả một mẫu thiết kế, cần nêu bốn nội dung nào?",
              "options": [
                "Chỉ ngày tháng",
                "Tên, vấn đề, lời giải và hệ quả",
                "Chỉ tên, màu, kích thước, ảnh",
                "Chỉ mã máy và địa chỉ"
              ],
              "answer": 1,
              "explanation": "Tên giúp nhận diện mẫu. Vấn đề, cách giải và hệ quả giúp người đọc quyết định khi nào nên dùng mẫu ấy.",
              "id": "7.4-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 30,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            },
            {
              "stem": "Nhiều màn hình tự cập nhật khi một trạng thái đổi gợi pattern nào?",
              "options": [
                "Observer",
                "Iterator duy nhất",
                "Chỉ Factory",
                "Chỉ Adapter"
              ],
              "answer": 0,
              "explanation": "Subject thông báo các Observer khi trạng thái thay đổi.",
              "id": "7.4-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 30,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            },
            {
              "stem": "Duyệt collection qua giao diện thống nhất gợi pattern nào?",
              "options": [
                "Observer",
                "Chỉ Facade",
                "Chỉ Decorator",
                "Iterator"
              ],
              "answer": 3,
              "explanation": "Iterator tách thao tác duyệt khỏi cách lưu trữ collection.",
              "id": "7.4-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 30,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            },
            {
              "stem": "Bổ sung chức năng cho object lúc chạy gợi pattern nào?",
              "options": [
                "Chỉ class inheritance bắt buộc",
                "Chỉ repository",
                "Decorator",
                "Chỉ state transition"
              ],
              "answer": 2,
              "explanation": "Decorator hỗ trợ gắn thêm trách nhiệm cho đối tượng linh hoạt.",
              "id": "7.4-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 30,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            }
          ]
        },
        {
          "id": "7.5",
          "title": "Hợp đồng của phương thức và cách rà soát mã",
          "minutes": 10,
          "objectives": [
            "Xác định tiền điều kiện, hậu điều kiện và bất biến của một thao tác",
            "Rà soát mã và tài liệu dựa trên những điều kiện đã cam kết"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Hợp đồng của một phương thức nêu rõ trách nhiệm của bên gọi và điều phương thức bảo đảm. **Tiền điều kiện (precondition)** phải đúng trước khi gọi. **Hậu điều kiện (postcondition)** phải đúng sau khi thao tác hoàn tất thành công. **Bất biến (invariant)** là tính chất đối tượng cần duy trì ở các trạng thái hợp lệ. Khi thiết kế, nhóm có thể dùng mã giả hoặc lưu đồ để rà soát thuật toán và đối chiếu với yêu cầu."
            },
            {
              "type": "bullets",
              "items": [
                "Mã cần đúng và rõ. Giới hạn visibility, dùng tên nhất quán, khởi tạo thuộc tính và chỉ bắt ngoại lệ mà phần mã biết xử lý.",
                "Inspection xét tên và mục đích lớp, thuộc tính cần thiết, constructor, chữ ký hàm, tiền/hậu điều kiện, khả năng kết thúc vòng lặp và xử lý dữ liệu không hợp lệ.",
                "Tài liệu phương thức nên nêu mục đích, tham số, kết quả, ngoại lệ và hợp đồng. Tài liệu thuộc tính nên ghi ý nghĩa và invariant.",
                "Thiết kế UI bắt đầu bằng hiểu người dùng và nhiệm vụ, rồi tổ chức điều hướng nhất quán, nhóm nội dung liên quan và phản hồi rõ."
              ]
            },
            {
              "type": "example",
              "title": "Rút tiền từ tài khoản không cho phép thấu chi",
              "text": "Trước khi gọi withdraw(a), số tiền a phải không âm và không vượt quá số dư. Sau khi rút thành công, số dư mới bằng số dư cũ trừ a. Nếu tài khoản có 500.000 đồng và rút 200.000 đồng thì số dư còn 300.000 đồng. Bất biến “số dư luôn không âm” vẫn được giữ."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Khi xem lại mã, hãy kiểm tra xem hàm có tự đòi thêm điều kiện mà hợp đồng chưa nêu hay không. Sau đó, đối chiếu kết quả với hậu điều kiện và kiểm tra bất biến. Việc rà soát này bổ sung cho các ca kiểm thử."
            }
          ],
          "sources": [
            {
              "path": "Slide-30.pdf",
              "page": 55,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 56,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 58,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 59,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 63,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 65,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-31.pdf",
              "page": 5,
              "label": "Lập trình và tích hợp mã"
            },
            {
              "path": "Slide-31.pdf",
              "page": 7,
              "label": "Lập trình và tích hợp mã"
            },
            {
              "path": "Slide-31.pdf",
              "page": 8,
              "label": "Lập trình và tích hợp mã"
            },
            {
              "path": "Slide-31.pdf",
              "page": 10,
              "label": "Lập trình và tích hợp mã"
            },
            {
              "path": "Slide-31.pdf",
              "page": 19,
              "label": "Lập trình và tích hợp mã"
            }
          ],
          "checks": [
            {
              "stem": "Precondition là gì?",
              "options": [
                "Số dòng tài liệu",
                "Điều kiện cần đúng trước khi thao tác được thực hiện theo hợp đồng",
                "Kết quả sau mọi lỗi",
                "Tên phương thức"
              ],
              "answer": 1,
              "explanation": "Bên gọi cần đáp ứng tiền điều kiện để nhận bảo đảm tương ứng.",
              "id": "7.5-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 55,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            },
            {
              "stem": "Postcondition của withdraw(a) không thấu chi có thể là gì?",
              "options": [
                "balance mới bằng balance cũ trừ a",
                "balance luôn tăng gấp đôi",
                "a luôn bằng 0",
                "Tên khách hàng đổi"
              ],
              "answer": 0,
              "explanation": "Hậu điều kiện mô tả tác động của thao tác thành công.",
              "id": "7.5-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 55,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            },
            {
              "stem": "Nên cho phép truy cập dữ liệu trong phạm vi nào?",
              "options": [
                "Tất cả luôn public",
                "Tất cả luôn global",
                "Chỉ theo độ dài tên",
                "Ở phạm vi nhỏ nhất cần thiết"
              ],
              "answer": 3,
              "explanation": "Giới hạn quyền truy cập giúp che giấu chi tiết cài đặt và giảm sự phụ thuộc giữa các phần.",
              "id": "7.5-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 55,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            },
            {
              "stem": "Khi rà soát phần thân hàm, cần kiểm tra điều gì?",
              "options": [
                "Chỉ thời tiết lúc viết",
                "Chỉ tên máy tính",
                "Hàm bảo đảm hậu điều kiện và giữ được bất biến",
                "Chỉ màu nền IDE"
              ],
              "answer": 2,
              "explanation": "Ngoài kết quả trả về, cần kiểm tra xem vòng lặp có kết thúc và trạng thái đối tượng có hợp lệ sau khi hàm chạy hay không.",
              "id": "7.5-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 55,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            }
          ]
        },
        {
          "id": "7.6",
          "title": "Tái sử dụng, mã nguồn mở và tích hợp",
          "minutes": 10,
          "objectives": [
            "Tính đến chi phí điều chỉnh và tích hợp khi chọn phần mềm có sẵn",
            "Phân biệt môi trường phát triển (host) và môi trường chạy (target)"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Nhóm có thể tái sử dụng một ý tưởng thiết kế, một đối tượng, một thành phần hoặc cả hệ thống. Khi tính chi phí, nhớ cộng cả thời gian tìm kiếm, mua, điều chỉnh, cấu hình và tích hợp. Môi trường dùng để phát triển (host) có thể khác môi trường chạy sản phẩm (target). Vì vậy, trước khi triển khai cần kiểm tra tính tương thích, khả năng duy trì dịch vụ và lượng dữ liệu trao đổi giữa các thành phần."
            },
            {
              "type": "bullets",
              "items": [
                "Nhóm có thể lập trình từng phần rồi ghép dần vào các bản chạy (build). Sau mỗi lần ghép, cần kiểm tra giao diện giữa các phần và chạy lại các ca kiểm thử hồi quy.",
                "Nên tích hợp sớm những phần có nhiều rủi ro, phụ thuộc vào nền tảng hoặc cần trình diễn để lấy ý kiến người dùng.",
                "GPL, LGPL và BSD là các giấy phép mã nguồn mở có điều kiện khác nhau. Khi lựa chọn, hãy xem thư viện sẽ được sử dụng và phân phối ra sao."
              ]
            },
            {
              "type": "example",
              "title": "Tích hợp thư viện lịch vào ứng dụng",
              "text": "Nhóm thử thư viện trên thiết bị mà khách hàng sẽ dùng, viết phần chuyển đổi dữ liệu cuộc hẹn rồi ghép thư viện vào ứng dụng. Sau đó, nhóm kiểm tra lại cả thao tác đặt và hủy lịch để phát hiện lỗi do thay đổi vừa thực hiện."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Mỗi giấy phép mã nguồn mở có điều kiện sử dụng riêng. Khi dùng một thư viện, cần xem đúng giấy phép và phiên bản áp dụng cho thư viện đó."
            }
          ],
          "sources": [
            {
              "path": "Slide-30.pdf",
              "page": 40,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 41,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 44,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 46,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 49,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 50,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-30.pdf",
              "page": 52,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-31.pdf",
              "page": 3,
              "label": "Lập trình và tích hợp mã"
            },
            {
              "path": "Slide-31.pdf",
              "page": 22,
              "label": "Lập trình và tích hợp mã"
            },
            {
              "path": "Slide-31.pdf",
              "page": 25,
              "label": "Lập trình và tích hợp mã"
            },
            {
              "path": "Slide-31.pdf",
              "page": 26,
              "label": "Lập trình và tích hợp mã"
            }
          ],
          "checks": [
            {
              "stem": "Tái sử dụng một design pattern thuộc mức nào trong slide?",
              "options": [
                "Không phải tái sử dụng",
                "Abstraction level",
                "Chỉ system level",
                "Chỉ mã máy"
              ],
              "answer": 1,
              "explanation": "Mức abstraction dùng lại tri thức về giải pháp.",
              "id": "7.6-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 40,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            },
            {
              "stem": "Chi phí tái sử dụng có thể gồm gì?",
              "options": [
                "Tìm kiếm, thích nghi và tích hợp",
                "Chỉ số tiền mua ban đầu",
                "Luôn bằng không",
                "Chỉ in tài liệu"
              ],
              "answer": 0,
              "explanation": "Phải tính toàn bộ nỗ lực để thành phần làm việc trong hệ thống.",
              "id": "7.6-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 40,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            },
            {
              "stem": "Host-target development có nghĩa gì?",
              "options": [
                "Mọi máy đều bắt buộc cùng cấu hình",
                "Target là tên người kiểm thử",
                "Chỉ chạy trong trình biên dịch",
                "Phát triển trên host và chạy sản phẩm trên target"
              ],
              "answer": 3,
              "explanation": "Hai môi trường có thể khác nhau nên cần kiểm tra tương thích.",
              "id": "7.6-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 40,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            },
            {
              "stem": "Vì sao tích hợp phần rủi ro sớm có ích?",
              "options": [
                "Để trì hoãn mọi phản hồi",
                "Để xóa tất cả interface",
                "Phát hiện vấn đề giao tiếp và giả định khi còn thời gian xử lý",
                "Để không cần test nữa"
              ],
              "answer": 2,
              "explanation": "Tích hợp có kế hoạch giúp giảm rủi ro muộn.",
              "id": "7.6-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-30.pdf",
                  "page": 40,
                  "label": "Chương 7 · Thiết kế và hiện thực"
                }
              ]
            }
          ]
        },
        {
          "id": "7.7",
          "title": "Đo kích thước và độ phức tạp của mã nguồn",
          "minutes": 10,
          "objectives": [
            "Phân biệt cách đếm dòng mã, loại toán tử và số lần toán tử xuất hiện",
            "Tính độ phức tạp McCabe từ đồ thị luồng điều khiển"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Tài liệu hiện thực bổ sung giới thiệu Lines of Code (LoC), Software Science Measures và độ phức tạp của luồng điều khiển. Một chỉ số cần định nghĩa rõ cách đếm mới có thể dùng để so sánh. Với LoC, nhóm phải thống nhất đếm dòng vật lý hay câu lệnh, có tính comment, dòng trống và câu lệnh trải nhiều dòng hay không."
            },
            {
              "type": "table",
              "headers": [
                "Đại lượng",
                "Ý nghĩa"
              ],
              "rows": [
                [
                  "n1 và n2",
                  "Số loại toán tử và toán hạng phân biệt"
                ],
                [
                  "N1 và N2",
                  "Tổng số lần xuất hiện toán tử và toán hạng"
                ],
                [
                  "Độ dài ước lượng Halstead",
                  "n1·log2(n1) + n2·log2(n2)"
                ],
                [
                  "Cyclomatic complexity McCabe",
                  "V(G) = E − N + 2P, với E là cạnh, N là nút, P là số thành phần liên thông trong cách lập CFG phù hợp"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Đối chiếu ví dụ vòng while và if",
              "text": "Trang 21 có CFG gồm 7 nút, 8 cạnh, một thành phần liên thông. Công thức McCabe cho V(G)=8−7+2=3, tương ứng hai quyết định nhị phân cộng một. Slide ghi E−N+1=2 và đánh dấu hai independent loops, là số chu trình độc lập của đồ thị. Cần phân biệt hai đại lượng khi đọc câu hỏi."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Trang 20 còn có công thức program difficulty dễ nhầm ký hiệu. Bài này dùng các định nghĩa số toán tử, toán hạng và không đưa công thức đó vào câu chấm tự động. Với metrics, cần bám cách định nghĩa được nêu rõ trong đề. Chỉ số là tín hiệu để phân tích, không tự nó chứng minh chất lượng phần mềm."
            }
          ],
          "sources": [
            {
              "path": "Slide-31.pdf",
              "page": 20,
              "label": "Lập trình và tích hợp mã"
            },
            {
              "path": "Slide-31.pdf",
              "page": 21,
              "label": "Lập trình và tích hợp mã"
            }
          ],
          "checks": [
            {
              "stem": "Muốn so sánh Lines of Code giữa các phiên bản, cần làm gì trước?",
              "options": [
                "Chỉ đếm tên lớp",
                "Thống nhất quy tắc đếm dòng",
                "Chọn font nhỏ nhất",
                "Xóa comment theo mọi trường hợp"
              ],
              "answer": 1,
              "explanation": "LoC có thể khác nhau tùy cách đếm dòng vật lý, câu lệnh và comment.",
              "id": "7.7-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-31.pdf",
                  "page": 20,
                  "label": "Lập trình và tích hợp mã"
                }
              ]
            },
            {
              "stem": "Trong ký hiệu Software Science, n1 khác N1 thế nào?",
              "options": [
                "n1 đếm loại toán tử, N1 đếm tổng lần xuất hiện",
                "Hai số luôn bằng nhau",
                "n1 là số người dùng, N1 là bộ nhớ",
                "n1 chỉ thời gian chạy"
              ],
              "answer": 0,
              "explanation": "Nếu dấu cộng xuất hiện ba lần và không có toán tử nào khác, ta có một loại toán tử (n1 = 1) và ba lần xuất hiện (N1 = 3).",
              "id": "7.7-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-31.pdf",
                  "page": 20,
                  "label": "Lập trình và tích hợp mã"
                }
              ]
            },
            {
              "stem": "Theo công thức McCabe V=E−N+2 cho CFG một thành phần liên thông có 8 cạnh và 7 nút, V bằng bao nhiêu?",
              "options": [
                "2",
                "1",
                "15",
                "3"
              ],
              "answer": 3,
              "explanation": "Thay số cạnh E = 8 và số nút N = 7 vào công thức, ta được V = 8 − 7 + 2 = 3.",
              "id": "7.7-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-31.pdf",
                  "page": 20,
                  "label": "Lập trình và tích hợp mã"
                }
              ]
            },
            {
              "stem": "Đoạn mã có hai quyết định nhị phân độc lập về cấu trúc như while và if thường có McCabe complexity bao nhiêu?",
              "options": [
                "1",
                "2",
                "3",
                "0"
              ],
              "answer": 2,
              "explanation": "Với giả định CFG thông thường, số quyết định cộng một là 2+1=3.",
              "id": "7.7-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-31.pdf",
                  "page": 20,
                  "label": "Lập trình và tích hợp mã"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 8,
      "title": "Kiểm thử phần mềm",
      "english": "Software Testing",
      "summary": "Chọn dữ liệu kiểm thử, đọc độ bao phủ và xác định khi nào một phiên bản đủ điều kiện để bàn giao.",
      "lessons": [
        {
          "id": "8.1",
          "title": "Mục đích và các cấp kiểm thử",
          "minutes": 10,
          "objectives": [
            "Phân biệt việc đọc mã để tìm lỗi với việc chạy chương trình để kiểm thử",
            "Chọn cấp kiểm thử phù hợp với phạm vi cần kiểm tra"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Khi kiểm thử, nhóm chạy chương trình với dữ liệu đã chọn rồi so sánh kết quả thực tế với kết quả mong đợi. **Validation testing** tìm bằng chứng cho thấy phần mềm đáp ứng yêu cầu. **Defect testing** chủ động tìm tình huống làm phần mềm xử lý sai. Một ca thất bại có thể làm lộ lỗi. Dù mọi ca đã chạy đều đạt, vẫn có thể còn lỗi ở những tình huống chưa thử."
            },
            {
              "type": "table",
              "headers": [
                "Cấp hoặc hoạt động",
                "Trọng tâm"
              ],
              "rows": [
                [
                  "Inspection",
                  "Xem xét biểu diễn tĩnh như tài liệu và mã, không cần chạy chương trình"
                ],
                [
                  "Unit testing",
                  "Đơn vị hoặc lớp riêng trong điều kiện cô lập"
                ],
                [
                  "Component testing",
                  "Giao diện khi ghép các đơn vị thành thành phần"
                ],
                [
                  "System testing",
                  "Tương tác và hành vi nổi lên của toàn hệ thống"
                ],
                [
                  "Release / user testing",
                  "Đánh giá phiên bản bàn giao / phản hồi trong bối cảnh người dùng"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Một lần rút tiền có thể chưa làm lộ lỗi",
              "text": "Nạp 100.000 đồng rồi rút 80.000 đồng. Lần rút đầu thành công. Nếu tiếp tục rút 80.000 đồng từ tài khoản không cho phép thấu chi, hệ thống phải từ chối vì chỉ còn 20.000 đồng. Kiểm thử cả chuỗi thao tác giúp phát hiện lỗi cập nhật số dư."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Rà soát tĩnh (inspection) giúp phát hiện lỗi bằng cách đọc mã và tài liệu. Kiểm thử động đòi hỏi chạy chương trình. Khi kiểm thử lớp có kế thừa, hãy xem cả hành vi mà lớp đó nhận từ lớp cha."
            }
          ],
          "sources": [
            {
              "path": "Slide-32.pdf",
              "page": 3,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 4,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 6,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 9,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 11,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 19,
              "label": "Chương 8 · Kiểm thử phần mềm"
            }
          ],
          "checks": [
            {
              "stem": "Kiểm thử có thể chứng minh điều gì?",
              "options": [
                "Có lỗi khi tìm được tình huống gây sai",
                "Không còn bất kỳ lỗi nào sau vài lần chạy",
                "Mọi yêu cầu đều hoàn hảo",
                "Mọi môi trường đều giống nhau"
              ],
              "answer": 0,
              "explanation": "Testing có thể bộc lộ lỗi nhưng không chứng minh tuyệt đối sự vắng mặt lỗi.",
              "id": "8.1-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 3,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            },
            {
              "stem": "Inspection thuộc loại kiểm tra nào?",
              "options": [
                "Chỉ chạy tải cực lớn",
                "Chỉ người dùng thử beta",
                "Chỉ thực thi production",
                "Tĩnh"
              ],
              "answer": 3,
              "explanation": "Inspection phân tích tài liệu hoặc mã mà không cần chạy chúng.",
              "id": "8.1-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 3,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            },
            {
              "stem": "Khi ghép các đơn vị mã lại, cấp kiểm thử nào tập trung vào giao diện giữa chúng?",
              "options": [
                "Chỉ acceptance testing",
                "Chỉ marketing test",
                "Component testing",
                "Chỉ alpha testing"
              ],
              "answer": 2,
              "explanation": "Kiểm thử thành phần giúp phát hiện lỗi chỉ xuất hiện khi các đơn vị trao đổi dữ liệu hoặc gọi nhau.",
              "id": "8.1-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 3,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            },
            {
              "stem": "Kiểm thử đầy đủ một lớp cần xét gì?",
              "options": [
                "Chỉ số dòng file header",
                "Thao tác, thuộc tính và các trạng thái liên quan",
                "Chỉ tên lớp",
                "Chỉ constructor duy nhất"
              ],
              "answer": 1,
              "explanation": "Object class testing cần xét hành vi và chuỗi chuyển trạng thái.",
              "id": "8.1-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 3,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            }
          ]
        },
        {
          "id": "8.2",
          "title": "Kiểm thử hộp đen, phân hoạch và giá trị biên",
          "minutes": 10,
          "objectives": [
            "Chia dữ liệu đầu vào thành các nhóm có cùng cách xử lý",
            "Chọn giá trị sát biên và xác định kết quả mong đợi cho từng trường hợp"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**Kiểm thử hộp đen (black-box testing)** dựa vào đặc tả đầu vào và kết quả mong đợi. Ta chia dữ liệu thành các nhóm mà hệ thống dự kiến sẽ xử lý giống nhau, còn gọi là **phân hoạch tương đương**. Mỗi nhóm cần ít nhất một giá trị đại diện. Tại điểm chuyển giữa hai nhóm, hãy thử thêm những giá trị ngay sát ranh giới vì lập trình viên dễ nhầm giữa < và ≤."
            },
            {
              "type": "example",
              "title": "Chọn dữ liệu kiểm thử cho ô nhập tuổi",
              "text": "Giả sử hệ thống chấp nhận tuổi nguyên từ 18 đến 60, kể cả hai đầu mút. Ta có ba nhóm. Tuổi 10 đại diện cho nhóm quá nhỏ, 30 nằm trong khoảng hợp lệ và 70 đại diện cho nhóm quá lớn. Khi thử sát biên, hệ thống phải từ chối 17 và 61, đồng thời chấp nhận 18, 19, 59 và 60."
            },
            {
              "type": "bullets",
              "items": [
                "Nếu biểu mẫu cho phép nhập chữ, bỏ trống hoặc có nhiều trường phụ thuộc nhau, hãy bổ sung các nhóm dữ liệu tương ứng.",
                "Mỗi ca kiểm thử cần có mã, điều kiện ban đầu, dữ liệu đầu vào, các bước thực hiện và kết quả mong đợi.",
                "Gắn từng ca kiểm thử với yêu cầu tương ứng để tìm những yêu cầu chưa được kiểm tra."
              ]
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Một giá trị ở giữa miền hợp lệ không thay cho kiểm tra biên. Số lượng phân hoạch phụ thuộc yêu cầu và giả định dữ liệu mà đề nêu."
            }
          ],
          "sources": [
            {
              "path": "Slide-32.pdf",
              "page": 13,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 14,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 17,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 23,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 24,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 34,
              "label": "Chương 8 · Kiểm thử phần mềm"
            }
          ],
          "checks": [
            {
              "stem": "Black-box testing xây test chủ yếu từ đâu?",
              "options": [
                "Đặc tả và hành vi mong đợi",
                "Chỉ số dòng mã",
                "Chỉ đường dẫn cài IDE",
                "Chỉ độ dài tên biến"
              ],
              "answer": 0,
              "explanation": "Hộp đen đánh giá đầu vào và đầu ra theo yêu cầu.",
              "id": "8.2-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 13,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            },
            {
              "stem": "Tuổi nguyên hợp lệ 18–60, giá trị nào ở ngay dưới biên dưới?",
              "options": [
                "30",
                "50",
                "60",
                "17"
              ],
              "answer": 3,
              "explanation": "Giá trị 17 giúp kiểm tra điều kiện loại đầu vào dưới 18.",
              "id": "8.2-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 13,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            },
            {
              "stem": "Phân hoạch tương đương nhằm làm gì?",
              "options": [
                "Bỏ mọi dữ liệu lỗi",
                "Biến mọi đầu vào thành cùng giá trị",
                "Nhóm giá trị có cách xử lý tương tự để chọn đại diện",
                "Chỉ kiểm tra giá trị đúng"
              ],
              "answer": 2,
              "explanation": "Nên có đại diện cả phân hoạch hợp lệ và không hợp lệ.",
              "id": "8.2-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 13,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            },
            {
              "stem": "Ca kiểm thử thiếu expected result gặp khó khăn gì?",
              "options": [
                "Không thể viết bằng tiếng Việt",
                "Không có cơ sở rõ để kết luận pass hoặc fail",
                "Không thể đánh số",
                "Không thể lưu vào file"
              ],
              "answer": 1,
              "explanation": "Phải biết kết quả mong đợi để so sánh với thực tế.",
              "id": "8.2-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 13,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            }
          ]
        },
        {
          "id": "8.3",
          "title": "Kiểm thử hộp trắng và độ bao phủ",
          "minutes": 10,
          "objectives": [
            "Phân biệt bao phủ câu lệnh, nhánh và đường đi",
            "Nhận ra lỗi khi hai thành phần gọi nhau hoặc trao đổi dữ liệu"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**Kiểm thử hộp trắng (white-box testing)** dựa trên cấu trúc mã nguồn. Bao phủ câu lệnh (statement coverage) cho biết câu lệnh nào đã chạy. Bao phủ nhánh (branch coverage) xét các kết quả của từng quyết định. Bao phủ đường đi (path coverage) xét cả chuỗi nhánh đã đi qua. Khi có vòng lặp, số đường đi có thể rất lớn. Dù đạt độ bao phủ cao, vẫn phải so sánh kết quả với yêu cầu."
            },
            {
              "type": "table",
              "headers": [
                "Lỗi interface",
                "Ví dụ"
              ],
              "rows": [
                [
                  "Interface misuse",
                  "Truyền tham số sai thứ tự hoặc sai cách dùng"
                ],
                [
                  "Interface misunderstanding",
                  "Bên gọi giả định sai ý nghĩa hoặc hành vi dịch vụ"
                ],
                [
                  "Timing error",
                  "Bên đọc dùng dữ liệu cũ vì hai thành phần chạy khác tốc độ"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Chạy hết câu lệnh mà vẫn bỏ sót một nhánh",
              "text": "Giả sử ban đầu y = 0. Chương trình chỉ gán y = 1 nếu x > 0, sau đó in y. Với x = 1, mọi câu lệnh đều đã chạy và kết quả là 1. Nhưng ta vẫn chưa biết điều gì xảy ra khi điều kiện sai. Thử thêm x = 0 để kiểm tra chương trình có in đúng 0 hay không."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Vòng lặp nên xét không chạy, một lần, nhiều lần và điều kiện kết thúc theo khả năng của bài toán. Phân biệt statement, branch và path khi đọc đáp án."
            }
          ],
          "sources": [
            {
              "path": "Slide-32.pdf",
              "page": 15,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 17,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 18,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 25,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 26,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 27,
              "label": "Chương 8 · Kiểm thử phần mềm"
            }
          ],
          "checks": [
            {
              "stem": "Chạy hết mọi câu lệnh có bảo đảm đã thử cả hai kết quả đúng và sai của mỗi điều kiện if không?",
              "options": [
                "Không",
                "Luôn chắc chắn",
                "Chỉ cần một đầu vào bất kỳ",
                "Chắc nếu tên hàm ngắn"
              ],
              "answer": 0,
              "explanation": "Một nhánh có thể không chứa câu lệnh riêng nhưng vẫn cần được thử.",
              "id": "8.3-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 15,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            },
            {
              "stem": "Truyền (width,height) thành (height,width) là ví dụ gì?",
              "options": [
                "Chỉ thay đổi requirement",
                "Chỉ beta testing",
                "Chỉ refactoring hợp lệ",
                "Interface misuse"
              ],
              "answer": 3,
              "explanation": "Bên gọi dùng sai interface dù có thể vẫn khớp kiểu dữ liệu.",
              "id": "8.3-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 15,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            },
            {
              "stem": "Đọc dữ liệu cũ do các tiến trình xử lý khác tốc độ là lỗi gì?",
              "options": [
                "Chỉ lỗi giấy phép",
                "Chỉ thiếu user story",
                "Timing error",
                "Chỉ lỗi đặt tên"
              ],
              "answer": 2,
              "explanation": "Lỗi do thời điểm tương tác có thể xuất hiện sau khi ghép thành phần.",
              "id": "8.3-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 15,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            },
            {
              "stem": "Vì sao khó kiểm tra mọi đường đi khi chương trình có vòng lặp?",
              "options": [
                "Vì path không liên quan chương trình",
                "Số đường đi có thể rất lớn hoặc không hữu hạn theo số lần lặp",
                "Vì không có điều kiện nào",
                "Vì mọi vòng lặp chỉ chạy một lần"
              ],
              "answer": 1,
              "explanation": "Mỗi số lần lặp có thể tạo ra một đường đi khác. Vì thế, nhóm thường chọn các trường hợp như không lặp, lặp một lần và lặp nhiều lần.",
              "id": "8.3-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 15,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            }
          ]
        },
        {
          "id": "8.4",
          "title": "Kiểm thử hồi quy, phát hành và nghiệm thu",
          "minutes": 10,
          "objectives": [
            "Chọn loại kiểm thử phù hợp sau khi sửa mã hoặc trước khi phát hành",
            "Phân biệt thử nghiệm alpha, beta và kiểm thử nghiệm thu (acceptance testing)"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Sau khi sửa chương trình, nhóm chạy lại các ca cũ để tìm chức năng từng hoạt động nhưng nay bị hỏng. Đó là **kiểm thử hồi quy (regression testing)**. Trước khi bàn giao, một nhóm kiểm thử thường đánh giá toàn bộ phiên bản dựa trên đặc tả (release testing). Khi người dùng trực tiếp thử sản phẩm (user testing), họ có thể phát hiện vấn đề chỉ xuất hiện trong môi trường làm việc thực tế."
            },
            {
              "type": "table",
              "headers": [
                "Loại kiểm thử",
                "Mục đích"
              ],
              "rows": [
                [
                  "Performance",
                  "Đo đáp ứng với tải và hồ sơ sử dụng xác định"
                ],
                [
                  "Stress",
                  "Cố ý quá tải để quan sát hành vi khi vượt giới hạn"
                ],
                [
                  "Alpha",
                  "Người dùng hoặc đại diện làm việc với nhóm phát triển trong môi trường được kiểm soát"
                ],
                [
                  "Beta",
                  "Người dùng thử phiên bản trong môi trường thực tế"
                ],
                [
                  "Acceptance",
                  "Khách hàng đánh giá theo tiêu chí để quyết định nhận hệ thống"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Nghiệm thu hệ thống đặt lịch",
              "text": "Phòng khám yêu cầu mỗi khung giờ chỉ dành cho một bệnh nhân. Nhóm thử cho hai người đặt cùng một khung giờ vào cùng thời điểm. Nếu hệ thống xác nhận cả hai, phiên bản này chưa đạt tiêu chí nghiệm thu dù từng người vẫn đặt lịch riêng lẻ thành công."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Kiểm thử quá tải còn xem hệ thống phục hồi ra sao khi tải giảm. Khi nghiệm thu, hai bên cần thống nhất tiêu chí trước, lập kế hoạch, thiết kế và chạy các ca kiểm thử, rồi xem xét kết quả để quyết định có nhận sản phẩm hay không."
            }
          ],
          "sources": [
            {
              "path": "Slide-32.pdf",
              "page": 30,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 31,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 33,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 35,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 37,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 38,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 39,
              "label": "Chương 8 · Kiểm thử phần mềm"
            }
          ],
          "checks": [
            {
              "stem": "Mục đích regression testing là gì?",
              "options": [
                "Phát hiện thay đổi làm hỏng chức năng đã chạy",
                "Chỉ tìm font chữ mới",
                "Chỉ đo lương nhóm",
                "Chỉ kiểm tra máy in"
              ],
              "answer": 0,
              "explanation": "Kiểm thử hồi quy đặc biệt phù hợp tự động hóa để chạy lặp.",
              "id": "8.4-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 30,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            },
            {
              "stem": "Stress testing khác đo tải bình thường ở điểm nào?",
              "options": [
                "Chỉ chạy không có dữ liệu",
                "Chỉ đọc tài liệu",
                "Chỉ hỏi ý kiến tiếp thị",
                "Cố ý vượt tải để quan sát hành vi thất bại"
              ],
              "answer": 3,
              "explanation": "Stress là một dạng kiểm thử hiệu năng có quá tải có chủ đích.",
              "id": "8.4-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 30,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            },
            {
              "stem": "Ai quyết định nhận hệ thống qua acceptance testing?",
              "options": [
                "Chỉ thư viện UI",
                "Chỉ nhà cung cấp bàn phím",
                "Khách hàng hoặc bên có thẩm quyền chấp nhận theo thỏa thuận",
                "Chỉ trình biên dịch"
              ],
              "answer": 2,
              "explanation": "Acceptance phục vụ quyết định hệ thống đủ phù hợp để đưa vào dùng.",
              "id": "8.4-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 30,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            },
            {
              "stem": "Trước khi lập kế hoạch kiểm thử nghiệm thu, hai bên cần thống nhất điều gì?",
              "options": [
                "Bỏ qua dữ liệu khách hàng",
                "Định nghĩa tiêu chí chấp nhận",
                "Xóa toàn bộ test cũ",
                "Giao sản phẩm không kiểm tra"
              ],
              "answer": 1,
              "explanation": "Tiêu chí là cơ sở cho kế hoạch và ca kiểm thử tiếp theo.",
              "id": "8.4-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-32.pdf",
                  "page": 30,
                  "label": "Chương 8 · Kiểm thử phần mềm"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 9,
      "title": "Tiến hóa và bảo trì",
      "english": "Software Evolution",
      "summary": "Tìm hiểu vì sao phần mềm vẫn thay đổi sau khi bàn giao và khi nào nên bảo trì, cải tạo hoặc thay thế hệ thống cũ.",
      "lessons": [
        {
          "id": "9.1",
          "title": "Vì sao phần mềm vẫn thay đổi sau khi bàn giao?",
          "minutes": 10,
          "objectives": [
            "Nêu những lý do khiến hệ thống đang hoạt động cần được cập nhật",
            "Phân biệt ba giai đoạn evolution, servicing và phase-out"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Một ứng dụng vẫn cần cập nhật sau khi bàn giao. Người dùng có thể muốn thêm tính năng, hệ điều hành có thể thay đổi và một số lỗi chỉ xuất hiện khi vận hành thực tế. Tổ chức cũng có thể cần tăng tốc độ xử lý hoặc độ tin cậy. Việc điều chỉnh phần mềm qua nhiều phiên bản để tiếp tục đáp ứng các nhu cầu đó gọi là **tiến hóa phần mềm (software evolution)**."
            },
            {
              "type": "table",
              "headers": [
                "Giai đoạn",
                "Đặc điểm"
              ],
              "rows": [
                [
                  "Evolution",
                  "Đang vận hành và tiếp tục nhận yêu cầu mới"
                ],
                [
                  "Servicing",
                  "Giữ hoạt động bằng sửa lỗi và thích nghi môi trường, ít mở rộng"
                ],
                [
                  "Phase-out",
                  "Vẫn có thể được dùng nhưng không tiếp tục thay đổi"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Một hệ thống học vụ",
              "text": "Sau nhiều năm hoạt động, trường thêm hình thức đăng ký môn liên ngành. Hệ thống nhận chức năng mới trong giai đoạn evolution. Khi chuẩn bị thay thế, trường chỉ sửa lỗi thiết yếu, tương ứng servicing. Cuối cùng có thể giữ bản chỉ đọc và ngừng thay đổi."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Trong các câu hỏi về hệ thống đã bàn giao, bảo trì (maintenance) thường chỉ việc sửa đổi phần mềm đang dùng. Với sản phẩm đại trà, các thay đổi thường đến tay người dùng qua những phiên bản mới."
            }
          ],
          "sources": [
            {
              "path": "Slide-33.pdf",
              "page": 3,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 4,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 5,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 6,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 19,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            }
          ],
          "checks": [
            {
              "stem": "Yếu tố nào có thể thúc đẩy tiến hóa phần mềm?",
              "options": [
                "Chỉ màu tài liệu",
                "Chỉ tên người viết",
                "Không có yếu tố nào sau bàn giao",
                "Yêu cầu nghiệp vụ và môi trường thay đổi"
              ],
              "answer": 3,
              "explanation": "Slide nêu nhiều nguồn thay đổi gồm lỗi, nghiệp vụ, phần cứng và chất lượng.",
              "id": "9.1-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 3,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            },
            {
              "stem": "Servicing thường tập trung vào điều gì?",
              "options": [
                "Viết lại toàn bộ ngay lập tức",
                "Không bao giờ sửa gì",
                "Giữ hệ thống hoạt động bằng sửa lỗi và thích nghi môi trường",
                "Phát triển mọi tính năng mới có thể nghĩ ra"
              ],
              "answer": 2,
              "explanation": "Servicing có mức thay đổi hạn chế so với evolution.",
              "id": "9.1-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 3,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            },
            {
              "stem": "Phase-out theo slide có nghĩa gì?",
              "options": [
                "Chỉ đổi IDE",
                "Hệ thống có thể còn dùng nhưng không thay đổi thêm",
                "Luôn phải xóa mọi dữ liệu ngay",
                "Bắt đầu thu thập yêu cầu đầu tiên"
              ],
              "answer": 1,
              "explanation": "Phase-out là giai đoạn không tiếp tục thay đổi hệ thống.",
              "id": "9.1-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 3,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            },
            {
              "stem": "Vì sao tổ chức đầu tư vào tiến hóa?",
              "options": [
                "Để duy trì giá trị nghiệp vụ của tài sản phần mềm",
                "Vì mọi hệ thống mới đều miễn phí",
                "Vì không có người dùng",
                "Vì không cần quản lý chi phí"
              ],
              "answer": 0,
              "explanation": "Hệ thống hiện hữu thường là tài sản quan trọng và cần được cập nhật.",
              "id": "9.1-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 3,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            }
          ]
        },
        {
          "id": "9.2",
          "title": "Các loại bảo trì và cách xử lý thay đổi",
          "minutes": 10,
          "objectives": [
            "Phân biệt sửa lỗi, thích nghi với môi trường mới và thay đổi chức năng",
            "Xác định các phần chịu ảnh hưởng của một yêu cầu thay đổi"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Khi nhận đề nghị thay đổi, nhóm làm rõ yêu cầu, đánh giá tác động, chọn phiên bản sẽ cập nhật rồi sửa và kiểm thử. Tài liệu và cấu hình cũng cần được cập nhật. Nếu lỗi nghiêm trọng làm gián đoạn dịch vụ, nhóm có thể phải khắc phục ngay. Sau đó, nhóm vẫn cần rà soát, kiểm thử và ghi lại những gì đã thay đổi."
            },
            {
              "type": "table",
              "headers": [
                "Loại thay đổi trong slide",
                "Ví dụ"
              ],
              "rows": [
                [
                  "Repair software faults",
                  "Sửa tính sai tổng phí"
                ],
                [
                  "Adapt to operating environment",
                  "Điều chỉnh tương thích phiên bản hệ điều hành mới"
                ],
                [
                  "Add or modify functionality",
                  "Thêm cách lọc báo cáo theo khoa"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Thêm một trường bắt buộc vào hồ sơ",
              "text": "Một yêu cầu ngắn có thể khiến nhóm phải sửa cả biểu mẫu, cơ sở dữ liệu, API và các ca kiểm thử. Nhóm còn phải quyết định cách xử lý những hồ sơ cũ chưa có thông tin mới."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Bài này phân loại theo mục đích thay đổi. Hãy xem nhóm cần sửa lỗi, thích nghi với môi trường mới hay thêm chức năng. Một số tài liệu còn tách bảo trì phòng ngừa (preventive maintenance) thành nhóm riêng."
            }
          ],
          "sources": [
            {
              "path": "Slide-33.pdf",
              "page": 8,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 9,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 10,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 19,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 20,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 28,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            }
          ],
          "checks": [
            {
              "stem": "Sửa lỗi tính sai tổng tiền thuộc loại bảo trì nào?",
              "options": [
                "Chỉ thích nghi môi trường",
                "Chỉ thay đổi tổ chức",
                "Chỉ thêm nghiệp vụ mới",
                "Bảo trì sửa lỗi"
              ],
              "answer": 3,
              "explanation": "Chức năng tính tổng đã có, nhưng kết quả sai so với yêu cầu ban đầu.",
              "id": "9.2-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 8,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            },
            {
              "stem": "Điều chỉnh để chạy với hệ điều hành mới thuộc nhóm nào?",
              "options": [
                "Chỉ tạo user story mới",
                "Chỉ thay đổi logo",
                "Thích nghi môi trường",
                "Chỉ sửa lỗi đặc tả ban đầu"
              ],
              "answer": 2,
              "explanation": "Operating environment thay đổi dẫn đến adaptive maintenance.",
              "id": "9.2-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 8,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            },
            {
              "stem": "Thêm bộ lọc báo cáo mới thường thuộc nhóm nào?",
              "options": [
                "Chỉ đổi tên tệp",
                "Thêm hoặc sửa chức năng",
                "Chỉ thay thế ổ cứng",
                "Chỉ dọn build"
              ],
              "answer": 1,
              "explanation": "Đó là mở rộng khả năng nghiệp vụ hệ thống cung cấp.",
              "id": "9.2-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 8,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            },
            {
              "stem": "Thay đổi khẩn cấp có thể xảy ra khi nào?",
              "options": [
                "Lỗi nghiêm trọng làm gián đoạn vận hành",
                "Mọi khi muốn bỏ qua kiểm tra",
                "Chỉ khi đổi tên dự án",
                "Chỉ sau khi xóa dữ liệu"
              ],
              "answer": 0,
              "explanation": "Slide nêu lỗi nghiêm trọng và tác động bất ngờ từ môi trường là lý do khẩn cấp.",
              "id": "9.2-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 8,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            }
          ]
        },
        {
          "id": "9.3",
          "title": "Nên giữ, cải tạo hay thay thế hệ thống cũ?",
          "minutes": 10,
          "objectives": [
            "Nhận ra các rủi ro khi thay thế hệ thống cũ (legacy system)",
            "Chọn hướng xử lý dựa trên chất lượng kỹ thuật và giá trị nghiệp vụ"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**Hệ thống cũ (legacy system)** thường dựa trên công nghệ ít được dùng trong các dự án mới. Khi đánh giá hệ thống, cần tính cả phần cứng, thư viện, dữ liệu và quy trình làm việc đang phụ thuộc vào nó. Một số quy tắc nghiệp vụ chỉ còn được ghi trong mã nguồn, khiến việc thay thế có thể gặp rủi ro. Hai yếu tố cần cân nhắc là chất lượng kỹ thuật và giá trị mà hệ thống mang lại cho tổ chức."
            },
            {
              "type": "table",
              "headers": [
                "Chất lượng / giá trị nghiệp vụ",
                "Chiến lược nên cân nhắc"
              ],
              "rows": [
                [
                  "Thấp / thấp",
                  "Loại bỏ và điều chỉnh quy trình nếu phù hợp"
                ],
                [
                  "Thấp / cao",
                  "Re-engineer hoặc thay thế có kế hoạch"
                ],
                [
                  "Cao / thấp",
                  "Đánh giá giữ lại, loại bỏ hoặc thay bằng sản phẩm sẵn có"
                ],
                [
                  "Cao / cao",
                  "Tiếp tục vận hành và bảo trì bình thường"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Có nên viết lại hệ thống tính lương đã dùng nhiều năm?",
              "text": "Mã nguồn khó sửa, nhưng chương trình đang xử lý đúng nhiều quy tắc phụ cấp mà tài liệu chưa ghi lại. Nếu viết lại ngay, nhóm có thể bỏ sót những quy tắc đó. Trước khi thay thế, cần tìm hiểu cách tính lương hiện tại và lên kế hoạch chuyển dữ liệu."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Đọc kỹ thứ tự hai cột. Chất lượng kỹ thuật cho biết hệ thống có dễ vận hành và bảo trì không. Giá trị nghiệp vụ cho biết tổ chức phụ thuộc vào hệ thống đến mức nào."
            }
          ],
          "sources": [
            {
              "path": "Slide-33.pdf",
              "page": 12,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 13,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 14,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 15,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 17,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            }
          ],
          "checks": [
            {
              "stem": "Legacy system bao gồm những gì?",
              "options": [
                "Chỉ mã nguồn cũ",
                "Chỉ thiết bị hỏng",
                "Chỉ giao diện xấu",
                "Phần mềm cùng phần cứng, dữ liệu và quy trình liên quan"
              ],
              "answer": 3,
              "explanation": "Hệ thống cũ còn gắn với dữ liệu, thiết bị và cách tổ chức công việc của những người đang sử dụng nó.",
              "id": "9.3-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 12,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            },
            {
              "stem": "Hệ thống chất lượng thấp, giá trị nghiệp vụ cao nên cân nhắc gì?",
              "options": [
                "Bỏ mọi quy tắc nghiệp vụ",
                "Giữ nguyên mã mãi mãi",
                "Re-engineering hoặc thay thế có kế hoạch",
                "Luôn xóa ngay không cần đánh giá"
              ],
              "answer": 2,
              "explanation": "Cần bảo toàn đóng góp nghiệp vụ đồng thời xử lý chi phí kỹ thuật.",
              "id": "9.3-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 12,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            },
            {
              "stem": "Hệ thống chất lượng cao và giá trị nghiệp vụ cao thường nên làm gì?",
              "options": [
                "Không cho ai sử dụng",
                "Tiếp tục vận hành và bảo trì",
                "Loại bỏ tự động vì cũ",
                "Bỏ sao lưu"
              ],
              "answer": 1,
              "explanation": "Hệ thống vẫn đáp ứng tốt công việc và còn dễ bảo trì nên tổ chức có thể tiếp tục sử dụng.",
              "id": "9.3-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 12,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            },
            {
              "stem": "Vì sao thay legacy có thể rủi ro?",
              "options": [
                "Quy tắc nghiệp vụ và đặc tả có thể chưa được ghi chép đầy đủ",
                "Vì hệ thống cũ luôn không có dữ liệu",
                "Vì mọi yêu cầu đều rõ tuyệt đối",
                "Vì phần mềm mới không bao giờ trễ"
              ],
              "answer": 0,
              "explanation": "Business rules ẩn và tích hợp chặt với quy trình làm chuyển đổi khó khăn.",
              "id": "9.3-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 12,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            }
          ]
        },
        {
          "id": "9.4",
          "title": "Cải tạo hệ thống và tái cấu trúc mã",
          "minutes": 10,
          "objectives": [
            "Phân biệt re-engineering với refactoring qua phạm vi thay đổi",
            "Nhận biết dấu hiệu mã khó bảo trì (code smell) và đề xuất cách sửa"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**Cải tạo hệ thống (re-engineering)** có thể gồm đọc ngược mã để hiểu thiết kế cũ, cập nhật tài liệu, chuyển đổi mã nguồn và tổ chức lại dữ liệu. **Tái cấu trúc mã (refactoring)** thường diễn ra từng bước nhỏ trong quá trình phát triển. Cả hai đều hướng tới việc giúp phần mềm dễ hiểu và dễ bảo trì hơn trong khi giữ nguyên chức năng hiện có."
            },
            {
              "type": "table",
              "headers": [
                "Code smell",
                "Hướng xem xét"
              ],
              "rows": [
                [
                  "Duplicate code",
                  "Tìm phần chung để giảm lặp phù hợp"
                ],
                [
                  "Long method",
                  "Tách theo trách nhiệm có tên rõ"
                ],
                [
                  "Data clumps",
                  "Nhóm dữ liệu đi cùng nhau thành object khi có ý nghĩa"
                ],
                [
                  "Speculative generality",
                  "Loại phần tổng quát hóa chưa có nhu cầu"
                ],
                [
                  "Switch lặp theo kiểu đối tượng",
                  "Cân nhắc tổ chức hành vi phù hợp thay vì sửa nhiều điểm"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Khi nào nên gom dữ liệu thành một đối tượng?",
              "text": "Nhiều hàm cùng nhận ba tham số name, email và phone. Nếu chúng luôn mô tả thông tin liên hệ của một người, nhóm có thể gom chúng vào lớp ContactInfo. Sau khi sửa, chạy lại các ca kiểm thử để chắc rằng kết quả vẫn như cũ."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Code smell là tín hiệu cần xem xét trong bối cảnh. Một switch hoặc một phương thức dài không tự nó chứng minh hệ thống sai. Mục đích là giảm khó hiểu và chi phí thay đổi."
            }
          ],
          "sources": [
            {
              "path": "Slide-33.pdf",
              "page": 22,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 23,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 24,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 25,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 26,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            },
            {
              "path": "Slide-33.pdf",
              "page": 27,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            }
          ],
          "checks": [
            {
              "stem": "Mục tiêu chính của re-engineering trong slide là gì?",
              "options": [
                "Thêm mọi nghiệp vụ mới",
                "Thay toàn bộ khách hàng",
                "Chỉ đổi tên release",
                "Làm hệ thống dễ bảo trì hơn và giữ chức năng"
              ],
              "answer": 3,
              "explanation": "Có thể tái cấu trúc và viết lại phần hệ thống mà không đổi chức năng.",
              "id": "9.4-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 22,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            },
            {
              "stem": "Refactoring được thực hiện theo cách nào?",
              "options": [
                "Chỉ khi mua máy mới",
                "Không cần kiểm tra hành vi",
                "Liên tục trong phát triển và tiến hóa khi phù hợp",
                "Chỉ một lần sau khi sản phẩm bị bỏ"
              ],
              "answer": 2,
              "explanation": "Cải thiện thường xuyên giúp tránh suy thoái cấu trúc.",
              "id": "9.4-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 22,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            },
            {
              "stem": "Cùng một nhóm tham số xuất hiện trong nhiều hàm là dấu hiệu nào?",
              "options": [
                "Chỉ binary search",
                "Data clumps",
                "Chỉ availability",
                "Chỉ syntax error"
              ],
              "answer": 1,
              "explanation": "Nếu các trường này thường đi cùng nhau và có chung ý nghĩa, nhóm có thể gom chúng vào một đối tượng.",
              "id": "9.4-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 22,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            },
            {
              "stem": "Tổng quát hóa cho nhu cầu chưa có trong tương lai gợi smell nào?",
              "options": [
                "Speculative generality",
                "Chỉ regression",
                "Chỉ partition",
                "Chỉ alpha test"
              ],
              "answer": 0,
              "explanation": "Mức linh hoạt không cần thiết có thể làm tăng phức tạp và nên được xem lại.",
              "id": "9.4-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Slide-33.pdf",
                  "page": 22,
                  "label": "Chương 9 · Tiến hóa và bảo trì"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 10,
      "title": "Bổ sung theo đề cương 2025",
      "english": "Syllabus Supplements",
      "summary": "Ôn CI/CD, DevOps, đảm bảo chất lượng và các kiểu kiến trúc bổ sung theo đề cương năm 2025. Bộ slide năm 2019 chưa trình bày riêng các chủ đề này.",
      "lessons": [
        {
          "id": "10.1",
          "title": "Tích hợp, chuyển giao và triển khai liên tục (CI/CD)",
          "minutes": 10,
          "objectives": [
            "Mô tả các bước từ lúc cập nhật mã đến lúc có bản phát hành",
            "Phân biệt continuous delivery và continuous deployment qua bước phê duyệt"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**Tích hợp liên tục (continuous integration, CI)** là việc thường xuyên ghép các thay đổi vào mã nguồn chung. Mỗi lần tích hợp, hệ thống tự tạo bản chạy (build) và chạy các ca kiểm thử để nhóm sớm biết nếu các phần không hoạt động cùng nhau. Các bước tự động nối tiếp nhau tạo thành một quy trình gọi là pipeline. Hai cách hiểu của CD khác nhau ở bước đưa bản mới đến người dùng."
            },
            {
              "type": "table",
              "headers": [
                "Khái niệm",
                "Điểm cần phân biệt"
              ],
              "rows": [
                [
                  "Continuous integration",
                  "Tích hợp thường xuyên với kiểm tra tự động"
                ],
                [
                  "Continuous delivery",
                  "Giữ phần mềm ở trạng thái có thể phát hành, bước đưa ra production có thể cần quyết định"
                ],
                [
                  "Continuous deployment",
                  "Thay đổi vượt các kiểm tra được tự động triển khai production"
                ],
                [
                  "Pipeline",
                  "Chuỗi các bước tự động hóa để build, kiểm tra và chuẩn bị hoặc triển khai phiên bản"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Bản mới có tự đến tay người dùng không?",
              "text": "Mỗi lần nhóm cập nhật mã, hệ thống tự tạo bản chạy, kiểm thử từng đơn vị, kiểm tra tích hợp rồi đóng gói ứng dụng. Nếu cần người duyệt trước khi đưa bản này lên môi trường thật, đó là một ví dụ về continuous delivery. Nếu mọi bản đạt yêu cầu đều tự động được triển khai, đó là continuous deployment."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Nếu đề chỉ ghi CD, hãy tìm xem ai quyết định đưa bản mới lên môi trường thật (production). Dù dùng cách nào, quy trình cũng cần dừng và báo cho nhóm khi một bước kiểm tra bắt buộc thất bại."
            }
          ],
          "sources": [
            {
              "path": "Syllabus-01.pdf",
              "page": 8,
              "label": "Đề cương CO3001 năm 2025"
            },
            {
              "path": "Slide-31.pdf",
              "page": 23,
              "label": "Lập trình và tích hợp mã"
            },
            {
              "path": "Slide-31.pdf",
              "page": 25,
              "label": "Lập trình và tích hợp mã"
            },
            {
              "path": "Slide-26.pdf",
              "page": 12,
              "label": "Chương 3 · Phát triển linh hoạt"
            }
          ],
          "checks": [
            {
              "stem": "Mục tiêu trực tiếp của CI là gì?",
              "options": [
                "Bỏ toàn bộ kiểm thử",
                "Chỉ tự động gửi email",
                "Phát hiện vấn đề tích hợp sớm bằng build và kiểm tra thường xuyên",
                "Đợi cuối dự án mới ghép mã"
              ],
              "answer": 2,
              "explanation": "Tích hợp thường xuyên làm giảm khoảng thời gian từ thay đổi đến phản hồi.",
              "id": "10.1-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 8,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            },
            {
              "stem": "Điểm khác nhau giữa continuous delivery và continuous deployment là gì?",
              "options": [
                "Hai từ luôn chỉ một việc",
                "Continuous deployment tự đưa bản đạt yêu cầu lên môi trường thật",
                "Delivery luôn cấm tự động build",
                "CI luôn đồng nghĩa deployment"
              ],
              "answer": 1,
              "explanation": "Với continuous delivery, nhóm vẫn có thể yêu cầu phê duyệt trước khi phát hành.",
              "id": "10.1-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 8,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            },
            {
              "stem": "Nếu test bắt buộc thất bại trong pipeline, nên làm gì?",
              "options": [
                "Dừng và phản hồi để xử lý nguyên nhân",
                "Luôn triển khai tiếp",
                "Xóa test thất bại ngay",
                "Giấu kết quả"
              ],
              "answer": 0,
              "explanation": "Kiểm tra tự động có giá trị khi kết quả được dùng để kiểm soát bước tiếp theo.",
              "id": "10.1-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 8,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            },
            {
              "stem": "Artifact trong ví dụ pipeline là gì?",
              "options": [
                "Chỉ lời nhắn trong cuộc họp",
                "Chỉ tên sprint",
                "Chỉ một actor UML",
                "Đầu ra được tạo để bàn giao hoặc triển khai"
              ],
              "answer": 3,
              "explanation": "Artifact có thể là gói ứng dụng hoặc image có phiên bản để dùng ở bước sau.",
              "id": "10.1-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 8,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            }
          ]
        },
        {
          "id": "10.2",
          "title": "DevOps và cách phối hợp khi có sự cố",
          "minutes": 10,
          "objectives": [
            "Dùng nhật ký và chỉ số vận hành để tìm nguyên nhân sự cố",
            "Giải thích khi nào nên khôi phục phiên bản trước (rollback)"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**DevOps** là cách nhóm phát triển và nhóm vận hành cùng chịu trách nhiệm về dịch vụ. Họ phối hợp từ lúc viết mã, triển khai phiên bản mới đến khi theo dõi và khắc phục sự cố. Những gì học được trong quá trình vận hành giúp nhóm điều chỉnh thiết kế, bổ sung kiểm thử và chọn công việc cần ưu tiên."
            },
            {
              "type": "bullets",
              "items": [
                "Lưu từng phiên bản của cấu hình và tập lệnh triển khai để biết mỗi bản đã dùng thiết lập nào và có thể tái tạo lại môi trường đó.",
                "Nhật ký (log) ghi lại sự kiện, còn chỉ số (metric) cho thấy xu hướng như tỷ lệ lỗi tăng dần. Cảnh báo giúp nhóm biết khi nào cần can thiệp.",
                "Nếu bản mới có vấn đề, nhóm có thể quay về bản ổn định trước đó (rollback) hoặc phát hành nhanh bản sửa lỗi.",
                "Sau khi khắc phục sự cố, nhóm cập nhật danh sách công việc, thiết kế và bộ kiểm thử để tránh lặp lại lỗi."
              ]
            },
            {
              "type": "example",
              "title": "Tỷ lệ đặt lịch thất bại tăng sau khi cập nhật",
              "text": "Nhóm phát triển và vận hành cùng xem nhật ký, xác định lỗi xuất hiện từ bản mới rồi khôi phục bản chạy ổn định trước đó. Sau khi dịch vụ hoạt động trở lại, nhóm bổ sung ca kiểm thử để phát hiện sớm lỗi tương tự."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Công cụ CI giúp tự động hóa việc tích hợp. Để áp dụng DevOps, các nhóm còn cần chia sẻ thông tin, cùng xử lý sự cố và đưa bài học từ vận hành vào lần phát triển tiếp theo."
            }
          ],
          "sources": [
            {
              "path": "Syllabus-01.pdf",
              "page": 8,
              "label": "Đề cương CO3001 năm 2025"
            },
            {
              "path": "Slide-30.pdf",
              "page": 44,
              "label": "Chương 7 · Thiết kế và hiện thực"
            },
            {
              "path": "Slide-33.pdf",
              "page": 10,
              "label": "Chương 9 · Tiến hóa và bảo trì"
            }
          ],
          "checks": [
            {
              "stem": "DevOps nhấn mạnh cách làm việc nào?",
              "options": [
                "Chỉ tuyển một người làm mọi việc",
                "Chỉ đổi tên chức danh",
                "Nhóm phát triển và vận hành phối hợp và thường xuyên phản hồi cho nhau",
                "Chỉ mua thêm IDE"
              ],
              "answer": 2,
              "explanation": "Hai nhóm cùng theo dõi dịch vụ, xử lý sự cố và dùng thông tin từ vận hành để cải tiến sản phẩm.",
              "id": "10.2-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 8,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            },
            {
              "stem": "Vì sao script triển khai có phiên bản hữu ích?",
              "options": [
                "Để tránh mọi review",
                "Có thể truy vết và tái lập thay đổi",
                "Để khỏi cần hiểu môi trường",
                "Để luôn bỏ qua lỗi"
              ],
              "answer": 1,
              "explanation": "Phiên bản giúp biết cấu hình nào đi với bản sản phẩm nào.",
              "id": "10.2-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 8,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            },
            {
              "stem": "Log và metric hỗ trợ điều gì?",
              "options": [
                "Quan sát và chẩn đoán hệ thống đang chạy",
                "Chứng minh tuyệt đối không có lỗi",
                "Thay mọi yêu cầu nghiệp vụ",
                "Bỏ kiểm thử trước phát hành"
              ],
              "answer": 0,
              "explanation": "Thông tin vận hành giúp phát hiện và xử lý vấn đề thực tế.",
              "id": "10.2-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 8,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            },
            {
              "stem": "Kế hoạch rollback có mục đích gì?",
              "options": [
                "Xóa mọi lịch sử",
                "Bỏ toàn bộ dữ liệu theo mặc định",
                "Thay thế việc phân tích nguyên nhân",
                "Khôi phục phiên bản phù hợp khi bản mới gây sự cố"
              ],
              "answer": 3,
              "explanation": "Rollback là một cách giảm tác động sự cố khi đã được chuẩn bị thích hợp.",
              "id": "10.2-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 8,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            }
          ]
        },
        {
          "id": "10.3",
          "title": "Đảm bảo chất lượng (QA) trong phát triển phần mềm",
          "minutes": 10,
          "objectives": [
            "Phân biệt chỉ số về quy trình với chỉ số về sản phẩm",
            "Dùng lỗi thực tế để cải tiến cách rà soát và kiểm thử"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "**Đảm bảo chất lượng (quality assurance, QA)** gồm việc thống nhất tiêu chuẩn, lên kế hoạch kiểm tra và đánh giá cách nhóm áp dụng các tiêu chuẩn đó. Để biết quy trình có hiệu quả hay không, hãy xem cả kết quả trên sản phẩm. Chẳng hạn, nhóm có thể theo dõi tỷ lệ thay đổi được rà soát mã và số lỗi người dùng gặp sau khi phát hành."
            },
            {
              "type": "table",
              "headers": [
                "Nội dung",
                "Ví dụ"
              ],
              "rows": [
                [
                  "Quality assurance",
                  "Thống nhất tiêu chuẩn, cách review, kế hoạch và đánh giá việc áp dụng"
                ],
                [
                  "Chất lượng quy trình",
                  "Thời gian phản hồi lỗi, mức tuân thủ review và ổn định build"
                ],
                [
                  "Chất lượng sản phẩm",
                  "Mức đáp ứng yêu cầu, lỗi quan sát được, hiệu năng và khả năng sử dụng"
                ],
                [
                  "Phản hồi cải tiến",
                  "Dùng dữ liệu sản phẩm để thay đổi cách làm và đo lại"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Đã kiểm tra đủ các bước mà vẫn mất dữ liệu",
              "text": "Hai nhân viên cùng sửa một hồ sơ. Khi người thứ hai nhấn lưu, thay đổi của người thứ nhất biến mất. Ngoài việc sửa lỗi, nhóm cần bổ sung tình huống hai người cùng chỉnh sửa vào danh sách rà soát và bộ kiểm thử."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Hoàn thành đủ các bước cho thấy nhóm đã làm theo quy trình. Muốn biết sản phẩm có đáp ứng nhu cầu hay không, cần kiểm tra trực tiếp chức năng và chất lượng của sản phẩm."
            }
          ],
          "sources": [
            {
              "path": "Syllabus-01.pdf",
              "page": 8,
              "label": "Đề cương CO3001 năm 2025"
            },
            {
              "path": "Slide-25.pdf",
              "page": 30,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 31,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-25.pdf",
              "page": 33,
              "label": "Chương 2 · Quy trình phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 3,
              "label": "Chương 8 · Kiểm thử phần mềm"
            },
            {
              "path": "Slide-32.pdf",
              "page": 6,
              "label": "Chương 8 · Kiểm thử phần mềm"
            }
          ],
          "checks": [
            {
              "stem": "QA trong bài có phạm vi gì?",
              "options": [
                "Chỉ chọn phông chữ",
                "Chỉ thêm chức năng",
                "Thiết lập và đánh giá hoạt động để hỗ trợ chất lượng",
                "Chỉ chạy một test cuối"
              ],
              "answer": 2,
              "explanation": "QA xem xét cách làm, tiêu chuẩn và bằng chứng liên quan.",
              "id": "10.3-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 8,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            },
            {
              "stem": "Một chỉ số chất lượng sản phẩm là gì?",
              "options": [
                "Chỉ tuổi thành viên",
                "Thời gian phản hồi trong tải kiểm thử đã xác định",
                "Chỉ số cuộc họp",
                "Chỉ số trang kế hoạch"
              ],
              "answer": 1,
              "explanation": "Đây là thuộc tính quan sát được của sản phẩm.",
              "id": "10.3-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 8,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            },
            {
              "stem": "Hoàn thành mọi mục trong danh sách kiểm tra có chứng minh phần mềm đã hết lỗi không?",
              "options": [
                "Không, vẫn cần kiểm tra trực tiếp sản phẩm",
                "Có trong mọi trường hợp",
                "Chỉ cần chữ ký quản lý",
                "Có nếu checklist dài"
              ],
              "answer": 0,
              "explanation": "Danh sách kiểm tra có thể chưa bao quát mọi cách sử dụng phần mềm.",
              "id": "10.3-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 8,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            },
            {
              "stem": "Khi một lỗi thường xuyên tái diễn, nhóm cần xem lại những gì?",
              "options": [
                "Chỉ hồ sơ tiếp thị",
                "Chỉ lịch nghỉ phép",
                "Không cần ghi lại",
                "Cả sản phẩm và hoạt động phát triển có liên quan"
              ],
              "answer": 3,
              "explanation": "Ngoài việc sửa lỗi, nhóm nên tìm nguyên nhân khiến khâu rà soát hoặc kiểm thử bỏ sót lỗi này.",
              "id": "10.3-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 8,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            }
          ]
        },
        {
          "id": "10.4",
          "title": "Kiến trúc mở rộng và Agile cho nhiều nhóm",
          "minutes": 10,
          "objectives": [
            "So sánh microkernel, kiến trúc dựa trên dịch vụ và microservices",
            "Xác định những việc các nhóm Agile cần phối hợp khi cùng phát triển một sản phẩm"
          ],
          "blocks": [
            {
              "type": "p",
              "text": "Với **microkernel**, phần lõi cung cấp chức năng ổn định và các tiện ích mở rộng (plugin) bổ sung tính năng. Kiến trúc dựa trên dịch vụ (service-based architecture) chia chức năng thành nhiều dịch vụ có giao diện rõ ràng. Với **microservices**, mỗi dịch vụ thường đảm nhiệm một nhóm nghiệp vụ và có thể triển khai độc lập. Khi nhiều nhóm Agile cùng làm một sản phẩm, cách chia hệ thống sẽ ảnh hưởng trực tiếp đến cách họ phối hợp."
            },
            {
              "type": "table",
              "headers": [
                "Chủ đề",
                "Lợi ích và chi phí cần xét"
              ],
              "rows": [
                [
                  "Microkernel / plugin",
                  "Dễ bổ sung mở rộng, cần giữ hợp đồng plugin tương thích"
                ],
                [
                  "Service-based",
                  "Tách trách nhiệm và tái sử dụng dịch vụ, cần quản lý giao tiếp và dữ liệu"
                ],
                [
                  "Microservices",
                  "Tự chủ triển khai có thể tăng, đồng thời tăng công việc vận hành hệ phân tán"
                ],
                [
                  "Agile scaling",
                  "Nhiều nhóm cần phối hợp phụ thuộc, kiến trúc, chất lượng tích hợp và mục tiêu sản phẩm"
                ]
              ]
            },
            {
              "type": "example",
              "title": "Mở rộng trình soạn thảo và ứng dụng học tập",
              "text": "Trình soạn thảo có thể giữ chức năng mở và lưu tài liệu trong phần lõi, còn chức năng kiểm tra chính tả nằm trong tiện ích mở rộng. Với ứng dụng học tập, nếu quản lý lớp và thanh toán là hai dịch vụ riêng, nhóm phải tính cách xử lý khi đã thu tiền mà chưa ghi danh được cho sinh viên."
            },
            {
              "type": "callout",
              "title": "Ghi nhớ khi làm bài",
              "text": "Tách thêm dịch vụ giúp một số nhóm triển khai độc lập, nhưng cũng làm tăng số nơi có thể phát sinh lỗi khi giao tiếp. Khi nhiều nhóm cùng làm, cần thống nhất trách nhiệm, cách tích hợp và tiêu chí chất lượng."
            }
          ],
          "sources": [
            {
              "path": "Syllabus-01.pdf",
              "page": 6,
              "label": "Đề cương CO3001 năm 2025"
            },
            {
              "path": "Syllabus-01.pdf",
              "page": 7,
              "label": "Đề cương CO3001 năm 2025"
            },
            {
              "path": "Slide-29.pdf",
              "page": 7,
              "label": "Chương 6 · Thiết kế kiến trúc"
            },
            {
              "path": "Slide-29.pdf",
              "page": 13,
              "label": "Chương 6 · Thiết kế kiến trúc"
            }
          ],
          "checks": [
            {
              "stem": "Microkernel trong bài thường gồm gì?",
              "options": [
                "Chỉ một actor",
                "Chỉ phần cứng ngoại vi",
                "Lõi ổn định và các plugin mở rộng",
                "Chỉ một bảng dữ liệu"
              ],
              "answer": 2,
              "explanation": "Plugin bổ sung khả năng qua hợp đồng giao tiếp với lõi.",
              "id": "10.4-check-1",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 6,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            },
            {
              "stem": "Một chi phí cần tính khi dùng microservices là gì?",
              "options": [
                "Không bao giờ có lỗi mạng",
                "Độ phức tạp giao tiếp và vận hành phân tán",
                "Mọi kiểm thử tự biến mất",
                "Không cần giám sát"
              ],
              "answer": 1,
              "explanation": "Tách dịch vụ tạo thêm ranh giới và vấn đề phối hợp.",
              "id": "10.4-check-2",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 6,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            },
            {
              "stem": "Nhiều nhóm Agile cùng làm một sản phẩm cần quan tâm gì?",
              "options": [
                "Phụ thuộc và chất lượng tích hợp giữa các nhóm",
                "Chỉ velocity cao nhất của một cá nhân",
                "Không trao đổi yêu cầu",
                "Mỗi nhóm tự bỏ mọi hợp đồng chung"
              ],
              "answer": 0,
              "explanation": "Scaling cần giải quyết phối hợp ở quy mô lớn hơn một nhóm.",
              "id": "10.4-check-3",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 6,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            },
            {
              "stem": "Chọn kiến trúc phù hợp nên dựa vào đâu?",
              "options": [
                "Chỉ số dịch vụ càng nhiều càng tốt",
                "Chỉ tên pattern phổ biến",
                "Chỉ màu trên sơ đồ",
                "Yêu cầu, thuộc tính chất lượng và khả năng tổ chức"
              ],
              "answer": 3,
              "explanation": "Mỗi kiến trúc đều có lợi ích và chi phí riêng. Nhóm cần chọn cách phù hợp với nhu cầu và nguồn lực của dự án.",
              "id": "10.4-check-4",
              "sourceType": "authored",
              "answerOrigin": "authored",
              "sources": [
                {
                  "path": "Syllabus-01.pdf",
                  "page": 6,
                  "label": "Đề cương CO3001 năm 2025"
                }
              ]
            }
          ]
        }
      ],
      "supplemental": true
    }
  ],
  "questions": [
    {
      "id": "quiz-01-1",
      "chapter": 1,
      "stem": "Which of the following is the best case?",
      "options": [
        "None of the other answers are correct.",
        "Present only part of the available data that make customers happy.",
        "Can accept some under-the-table money from customers in some circumstances.",
        "Do not have responsibility to help colleagues to behave morally."
      ],
      "answer": 0,
      "explanation": "Kỹ sư cần trình bày dữ liệu trung thực, từ chối tiền hối lộ và giúp đồng nghiệp hành xử đúng mực. Cả ba cách ứng xử được nêu đều vi phạm những nguyên tắc này.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-02.pdf",
        "page": 1,
        "label": "Quiz 01 · Nhập môn công nghệ phần mềm",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Cách ứng xử nào phù hợp với đạo đức nghề nghiệp của kỹ sư phần mềm?",
      "optionsVi": [
        "Các phương án khác đều sai.",
        "Chỉ trình bày những dữ liệu làm khách hàng hài lòng.",
        "Có thể nhận tiền ngoài luồng từ khách hàng trong một số hoàn cảnh.",
        "Không có trách nhiệm giúp đồng nghiệp hành xử có đạo đức."
      ]
    },
    {
      "id": "quiz-01-2",
      "chapter": 1,
      "stem": "Choose the best answer about software engineering.",
      "options": [
        "Software engineering concerns only in building executable software.",
        "The production of software should be supper fast, no matter how many bugs there are.",
        "Software engineering is an engineering discipline that is concerned with all aspects of software production.",
        "All of the other answers are correct."
      ],
      "answer": 2,
      "explanation": "Công nghệ phần mềm bao gồm cả việc tìm hiểu yêu cầu, thiết kế, lập trình, kiểm thử, quản lý và bảo trì. Tạo ra chương trình chạy được mới chỉ là một phần công việc.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-02.pdf",
        "page": 2,
        "label": "Quiz 01 · Nhập môn công nghệ phần mềm",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Chọn phát biểu phù hợp nhất về công nghệ phần mềm.",
      "optionsVi": [
        "Công nghệ phần mềm chỉ quan tâm việc xây dựng phần mềm thực thi được.",
        "Việc sản xuất phần mềm phải cực kỳ nhanh, bất kể có bao nhiêu lỗi.",
        "Công nghệ phần mềm là một ngành kỹ thuật quan tâm đến mọi khía cạnh của việc sản xuất phần mềm.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-01-3",
      "chapter": 1,
      "stem": "Choose the best answer about software type.",
      "options": [
        "All of the other answers are correct.",
        "Business and society are always changing, we continuously need new techniques, methods, tools in software development.",
        "There are many different application types, each requires different appropriate techniques, methods and development tools.",
        "Software development should be performed in considering about platforms and computer/device types."
      ],
      "answer": 0,
      "explanation": "Một trò chơi trên điện thoại và hệ thống điều khiển máy bay có yêu cầu rất khác nhau. Nhóm phát triển cần chọn công cụ và phương pháp phù hợp với loại ứng dụng, thiết bị và nhu cầu thực tế.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-02.pdf",
        "page": 2,
        "label": "Quiz 01 · Nhập môn công nghệ phần mềm",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Chọn phát biểu phù hợp nhất về các loại phần mềm.",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Kinh doanh và xã hội luôn thay đổi nên liên tục cần kỹ thuật, phương pháp và công cụ mới trong phát triển phần mềm.",
        "Có nhiều loại ứng dụng, mỗi loại cần kỹ thuật, phương pháp và công cụ phát triển phù hợp.",
        "Khi phát triển phần mềm cần cân nhắc nền tảng và loại máy tính hoặc thiết bị."
      ]
    },
    {
      "id": "quiz-01-4",
      "chapter": 1,
      "stem": "Which of the following is/are not software engineer responsibilities?",
      "options": [
        "Satisfy customer requirements in all circumstances.",
        "Make sure that the software products are as professional as possible.",
        "Be fair and take action not to discriminate.",
        "Involves wider responsibilities than simply the application of technical skills."
      ],
      "answer": 0,
      "explanation": "Kỹ sư cần cân nhắc cả an toàn, đạo đức và lợi ích của cộng đồng. Chẳng hạn, nếu khách hàng yêu cầu thu thập dữ liệu riêng tư trái phép, kỹ sư có trách nhiệm từ chối.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-02.pdf",
        "page": 2,
        "label": "Quiz 01 · Nhập môn công nghệ phần mềm",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Điều nào sau đây không phải trách nhiệm của kỹ sư phần mềm?",
      "optionsVi": [
        "Thỏa mãn yêu cầu khách hàng trong mọi hoàn cảnh.",
        "Bảo đảm sản phẩm phần mềm có tính chuyên nghiệp cao nhất có thể.",
        "Công bằng và hành động để tránh phân biệt đối xử.",
        "Có những trách nhiệm rộng hơn việc đơn thuần áp dụng kỹ năng kỹ thuật."
      ]
    },
    {
      "id": "quiz-01-5",
      "chapter": 1,
      "stem": "Choose the best answer about software.",
      "options": [
        "Software are computer programs and associated document.",
        "Good software deliver requirement functionality, trustable, easy to use and maintainable.",
        "All of the other answers are correct.",
        "Software costs = development cost + testing cost + maintenance/upgrade cost + etc."
      ],
      "answer": 2,
      "explanation": "Phần mềm gồm chương trình và tài liệu đi kèm. Chất lượng còn phụ thuộc vào độ tin cậy, tính dễ sử dụng và khả năng bảo trì. Chi phí bao gồm cả kiểm thử, bảo trì và nâng cấp.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-02.pdf",
        "page": 3,
        "label": "Quiz 01 · Nhập môn công nghệ phần mềm",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Chọn phát biểu phù hợp nhất về phần mềm.",
      "optionsVi": [
        "Phần mềm gồm chương trình máy tính và tài liệu liên quan.",
        "Phần mềm tốt cung cấp chức năng yêu cầu, đáng tin cậy, dễ sử dụng và dễ bảo trì.",
        "Tất cả các phương án khác đều đúng.",
        "Chi phí phần mềm = chi phí phát triển + kiểm thử + bảo trì/nâng cấp + các chi phí khác."
      ]
    },
    {
      "id": "quiz-01-6",
      "chapter": 1,
      "stem": "Choose the best answer about people in software engineering.",
      "options": [
        "Software designer is not an engineering job as it uses no theory.",
        "Software developer has the responsibility on customer care, software design and software testing",
        "Programmer = coder + software tester",
        "None of the other answers are correct."
      ],
      "answer": 3,
      "explanation": "Thiết kế phần mềm có cơ sở lý thuyết và đòi hỏi kỹ năng kỹ thuật. Việc ai viết mã, kiểm thử hay hỗ trợ khách hàng tùy cách phân công của từng nhóm. Cả ba nhận định đều chưa chính xác.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-02.pdf",
        "page": 3,
        "label": "Quiz 01 · Nhập môn công nghệ phần mềm",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Chọn phát biểu phù hợp nhất về các vai trò trong công nghệ phần mềm.",
      "optionsVi": [
        "Thiết kế phần mềm không phải công việc kỹ thuật vì không sử dụng lý thuyết.",
        "Người phát triển phần mềm có trách nhiệm chăm sóc khách hàng, thiết kế và kiểm thử phần mềm.",
        "Lập trình viên = người viết mã + người kiểm thử phần mềm.",
        "Các phương án khác đều sai."
      ]
    },
    {
      "id": "quiz-01-7",
      "chapter": 1,
      "stem": "Choose the best answer about software classification.",
      "options": [
        "Each software type need appropriate techniques and development tools.",
        "Nowadays, we classify software based on the customers: cooperation-based software, single-user-based software and server-based software.",
        "All of the other answers are correct.",
        "We can classify software as old-fashion software (built by old development processes) and modern software (built by modern development processes)."
      ],
      "answer": 0,
      "explanation": "Cách chia phần mềm thành “kiểu cũ” và “hiện đại” chưa cho biết nên phát triển thế nào. Mỗi loại ứng dụng đòi hỏi công cụ và kỹ thuật phù hợp với yêu cầu, môi trường và mức rủi ro của nó.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-02.pdf",
        "page": 3,
        "label": "Quiz 01 · Nhập môn công nghệ phần mềm",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Chọn phát biểu phù hợp nhất về phân loại phần mềm.",
      "optionsVi": [
        "Mỗi loại phần mềm cần kỹ thuật và công cụ phát triển phù hợp.",
        "Ngày nay, phần mềm được phân loại theo khách hàng thành phần mềm cộng tác, phần mềm một người dùng và phần mềm dựa trên máy chủ.",
        "Tất cả các phương án khác đều đúng.",
        "Có thể chia phần mềm thành kiểu cũ, xây bằng quy trình cũ, và hiện đại, xây bằng quy trình hiện đại."
      ]
    },
    {
      "id": "quiz-01-8",
      "chapter": 1,
      "stem": "Show your opinion upon completing this course.",
      "options": [
        "All of the other answers are correct.",
        "To be a software engineer, we do not need to study any more knowledge when the course provides all.",
        "To be a software tester, we only need to study more all other programming languages.",
        "In all cases, we need to study/practice more knowledge and skills when this course is just about an introduction to the field."
      ],
      "answer": 3,
      "explanation": "Học phần này cung cấp kiến thức nền tảng. Muốn làm kỹ sư phần mềm hay chuyên viên kiểm thử, bạn vẫn cần học thêm và thực hành các kỹ năng của từng vị trí.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-02.pdf",
        "page": 4,
        "label": "Quiz 01 · Nhập môn công nghệ phần mềm",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Sau khi hoàn tất học phần nhập môn này, nhận định nào phù hợp?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Để trở thành kỹ sư phần mềm, không cần học thêm vì môn học đã cung cấp mọi kiến thức.",
        "Để trở thành người kiểm thử, chỉ cần học thêm tất cả ngôn ngữ lập trình khác.",
        "Trong mọi trường hợp đều cần học và thực hành thêm kiến thức, kỹ năng vì môn học chỉ giới thiệu lĩnh vực này."
      ]
    },
    {
      "id": "quiz-01-9",
      "chapter": 1,
      "stem": "Software engineering is an engineering discipline when it _____ .",
      "options": [
        "uses appropriate theories and methods to solve problems bearing in mind organizational and financial constraints.",
        "needs engineers to operate and develop.",
        "All of the other answers are correct.",
        "requires that the users should be trained well."
      ],
      "answer": 0,
      "explanation": "Kỹ sư vận dụng lý thuyết và phương pháp để giải quyết vấn đề thực tế. Khi chọn giải pháp, họ còn phải cân nhắc ngân sách, thời gian và nguồn lực của tổ chức.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-02.pdf",
        "page": 4,
        "label": "Quiz 01 · Nhập môn công nghệ phần mềm",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Vì sao công nghệ phần mềm được xem là một ngành kỹ thuật?",
      "optionsVi": [
        "Sử dụng lý thuyết và phương pháp phù hợp để giải quyết vấn đề, đồng thời cân nhắc ràng buộc tổ chức và tài chính.",
        "Cần kỹ sư để vận hành và phát triển.",
        "Tất cả các phương án khác đều đúng.",
        "Yêu cầu người dùng phải được đào tạo tốt."
      ]
    },
    {
      "id": "quiz-01-10",
      "chapter": 1,
      "stem": "Choose the wrong answer about software engineering activities.",
      "options": [
        "Good software can be accepted by customers should match the customer style/personality.",
        "The best technique in software engineering is the newest proposed one.",
        "Fundamental activities in software engineering: specification, development, validation and evolution.",
        "Software developer = software designer + programmer."
      ],
      "answer": 1,
      "explanation": "Kỹ thuật mới nhất chưa chắc phù hợp nhất. Chẳng hạn, một nhóm nhỏ có thể tốn nhiều thời gian học công cụ mới hơn số thời gian tiết kiệm được khi dùng nó.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-02.pdf",
        "page": 4,
        "label": "Quiz 01 · Nhập môn công nghệ phần mềm",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Chọn phát biểu sai về các hoạt động công nghệ phần mềm.",
      "optionsVi": [
        "Phần mềm tốt được khách hàng chấp nhận cần phù hợp phong cách hoặc tính cách khách hàng.",
        "Kỹ thuật tốt nhất trong công nghệ phần mềm là kỹ thuật mới được đề xuất nhất.",
        "Các hoạt động nền tảng gồm đặc tả, phát triển, xác nhận và tiến hóa.",
        "Người phát triển phần mềm = người thiết kế phần mềm + lập trình viên."
      ]
    },
    {
      "id": "quiz-02.1-1",
      "chapter": 2,
      "stem": "Software development activity _____.",
      "options": [
        "Includes: design and implementation and testing",
        "Is a process of converting specification into executable systems.",
        "Design step and then implementation step as in water fall.",
        "All of the other answers are correct."
      ],
      "answer": 1,
      "explanation": "Theo bài giảng, phát triển gồm thiết kế và lập trình để chuyển bản đặc tả thành hệ thống chạy được. Kiểm thử thuộc hoạt động xác nhận phần mềm.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-03.pdf",
        "page": 1,
        "label": "Quiz 02.1 · Quy trình phát triển phần mềm",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Hoạt động phát triển phần mềm (software development) là gì?",
      "optionsVi": [
        "Bao gồm thiết kế, triển khai và kiểm thử.",
        "Là quá trình chuyển đặc tả thành hệ thống thực thi được.",
        "Thực hiện bước thiết kế rồi đến bước triển khai như trong Waterfall.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-02.1-2",
      "chapter": 2,
      "stem": "Which of the following documents are in professional software development?",
      "options": [
        "Software Detail Design - SDD",
        "All of the other answers.",
        "Software Testing Document - STD",
        "Software Requirement Specification - SRS"
      ],
      "answer": 1,
      "explanation": "SRS mô tả yêu cầu, SDD mô tả thiết kế và STD mô tả cách kiểm thử. Mỗi tài liệu phục vụ một công việc khác nhau trong quá trình phát triển.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-03.pdf",
        "page": 2,
        "label": "Quiz 02.1 · Quy trình phát triển phần mềm",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Nhóm phát triển phần mềm chuyên nghiệp có thể sử dụng những tài liệu nào?",
      "optionsVi": [
        "Tài liệu thiết kế chi tiết phần mềm, SDD.",
        "Tất cả các phương án còn lại.",
        "Tài liệu kiểm thử phần mềm, STD.",
        "Đặc tả yêu cầu phần mềm, SRS."
      ]
    },
    {
      "id": "quiz-02.1-3",
      "chapter": 2,
      "stem": "Software specification activity _____.",
      "options": [
        "Is a fundamental activity in Software engineering.",
        "Can includes: requirement elicitation and analysis, requirement specification and requirement validation.",
        "Is a process of establishing the software requirements.",
        "All of the other answers are correct."
      ],
      "answer": 3,
      "explanation": "Nhóm phát triển cần thu thập và phân tích yêu cầu, viết thành bản đặc tả rồi kiểm tra xem bản này đã phản ánh đúng nhu cầu chưa.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-03.pdf",
        "page": 2,
        "label": "Quiz 02.1 · Quy trình phát triển phần mềm",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Hoạt động đặc tả phần mềm có đặc điểm nào?",
      "optionsVi": [
        "Là hoạt động nền tảng trong công nghệ phần mềm.",
        "Có thể gồm thu thập và phân tích, đặc tả và xác nhận yêu cầu.",
        "Là quá trình thiết lập yêu cầu phần mềm.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-02.1-4",
      "chapter": 2,
      "stem": "Which one is correct?",
      "options": [
        "In the waterfall model, there are alway 4 stages.",
        "In the waterfall model, we can not go back to the previous stage (only to the first stage if there is any problem in the latter stages).",
        "None of the other answers is correct.",
        "In the development step of incremental development, there is no more requirement analysis."
      ],
      "answer": 2,
      "explanation": "Số giai đoạn của mô hình thác nước tùy cách chia. Khi phát hiện sai sót, nhóm có thể quay lại giai đoạn trước. Với mô hình tăng dần, nhóm vẫn phân tích yêu cầu cho những phần chưa phát triển.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-03.pdf",
        "page": 2,
        "label": "Quiz 02.1 · Quy trình phát triển phần mềm",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Phát biểu nào sau đây đúng về các mô hình quy trình?",
      "optionsVi": [
        "Mô hình Waterfall luôn có 4 giai đoạn.",
        "Trong Waterfall, không thể quay lại giai đoạn trước, chỉ được quay về giai đoạn đầu khi có vấn đề ở các giai đoạn sau.",
        "Các phương án khác đều sai.",
        "Trong bước phát triển của incremental development không còn phân tích yêu cầu."
      ]
    },
    {
      "id": "quiz-02.1-5",
      "chapter": 2,
      "stem": "Choose the best answer about software process concept.",
      "options": [
        "All the other answers are correct.",
        "All software processes consist of fundamental activities: specification, development, validation and evolution.",
        "Software process model is another name for software process.",
        "Software process is a set of techniques in software development."
      ],
      "answer": 1,
      "explanation": "Quy trình là những hoạt động nhóm thực hiện. Mô hình quy trình mô tả các hoạt động đó ở mức khái quát. Bốn hoạt động chính là đặc tả, phát triển, xác nhận và tiến hóa phần mềm.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-03.pdf",
        "page": 3,
        "label": "Quiz 02.1 · Quy trình phát triển phần mềm",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Chọn phát biểu phù hợp nhất về khái niệm quy trình phần mềm.",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Mọi quy trình phần mềm đều có các hoạt động nền tảng gồm đặc tả, phát triển, xác nhận và tiến hóa.",
        "Mô hình quy trình phần mềm là tên gọi khác của quy trình phần mềm.",
        "Quy trình phần mềm là một tập kỹ thuật trong phát triển phần mềm."
      ]
    },
    {
      "id": "quiz-02.1-6",
      "chapter": 2,
      "stem": "In which CMM (Capability Maturity Model) level, the company guarantees about the continuously improvement in software process?",
      "options": [
        "6",
        "3",
        "5",
        "4"
      ],
      "answer": 2,
      "explanation": "CMM có năm mức. Ở mức 3, tổ chức chuẩn hóa quy trình. Ở mức 4, tổ chức dùng số liệu để quản lý. Đến mức 5 (Optimizing), tổ chức liên tục cải tiến quy trình.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-03.pdf",
        "page": 3,
        "label": "Quiz 02.1 · Quy trình phát triển phần mềm",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Ở mức CMM nào tổ chức chú trọng cải tiến liên tục quy trình phần mềm?",
      "optionsVi": [
        "6",
        "3",
        "5",
        "4"
      ]
    },
    {
      "id": "quiz-02.1-7",
      "chapter": 2,
      "stem": "Suppose that, some one states that: (1) Software specification is a process of specifying functionalities and constraints in development and operation software; (2) Software development is a process of transferring specification into executable system; (3) Software testing is part of software validation. Giving 1 point for each correct statement and -1 point for each incorrect statement. How many point do we have?",
      "options": [
        "-1",
        "3",
        "1",
        "-3"
      ],
      "answer": 1,
      "explanation": "Cả ba nhận định đều đúng. Đặc tả nêu yêu cầu, phát triển tạo ra hệ thống và kiểm thử giúp xác nhận hệ thống đáp ứng yêu cầu. Tổng cộng được 3 điểm.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-03.pdf",
        "page": 3,
        "label": "Quiz 02.1 · Quy trình phát triển phần mềm",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Mỗi nhận định đúng được cộng 1 điểm, mỗi nhận định sai bị trừ 1 điểm. Tổng điểm là bao nhiêu?\n(1) Đặc tả xác định chức năng và các ràng buộc khi phát triển, vận hành phần mềm.\n(2) Phát triển chuyển bản đặc tả thành hệ thống chạy được.\n(3) Kiểm thử là một phần của hoạt động xác nhận phần mềm.",
      "optionsVi": [
        "-1",
        "3",
        "1",
        "-3"
      ]
    },
    {
      "id": "quiz-02.1-8",
      "chapter": 2,
      "stem": "Choose the best answer about software processes.",
      "options": [
        "None of the other answers is correct.",
        "The reuse-oriented model can only be used together with the waterfall model.",
        "The waterfall model is currently used in small companies when it is traditional.",
        "The incremental process can only be applied when the development time is very long."
      ],
      "answer": 0,
      "explanation": "Có thể tái sử dụng phần mềm trong nhiều quy trình. Mô hình thác nước phù hợp hay không còn tùy mức độ ổn định của yêu cầu. Dự án ngắn cũng có thể phát triển theo từng phần.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-03.pdf",
        "page": 4,
        "label": "Quiz 02.1 · Quy trình phát triển phần mềm",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Chọn phát biểu phù hợp nhất về các quy trình phần mềm.",
      "optionsVi": [
        "Các phương án khác đều sai.",
        "Mô hình hướng tái sử dụng chỉ có thể dùng cùng mô hình Waterfall.",
        "Waterfall hiện được dùng trong các công ty nhỏ vì là mô hình truyền thống.",
        "Quy trình phát triển tăng dần chỉ có thể áp dụng khi thời gian phát triển rất dài."
      ]
    },
    {
      "id": "quiz-02.1-9",
      "chapter": 2,
      "stem": "Which one is so wrong in software processes?",
      "options": [
        "In the incremental process, the goal for each iteration (repeat) may not be depended on the previous iterations.",
        "In the incremental process, only the final product could be delivered to the customer.",
        "In the waterfall model, the previous phase should be done before starting the next phase.",
        "The incremental process allows fundamental software engineering activities such as specification, development and validation to be performed repeatedly."
      ],
      "answer": 1,
      "explanation": "Với mô hình tăng dần, nhóm có thể giao từng phiên bản để khách hàng dùng thử và góp ý trước khi sản phẩm hoàn thiện.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-03.pdf",
        "page": 4,
        "label": "Quiz 02.1 · Quy trình phát triển phần mềm",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Phát biểu nào sau đây sai về quy trình phần mềm?",
      "optionsVi": [
        "Trong mô hình tăng dần, mục tiêu mỗi vòng lặp có thể không phụ thuộc các vòng trước.",
        "Trong mô hình tăng dần, chỉ sản phẩm cuối cùng mới được bàn giao cho khách hàng.",
        "Trong Waterfall, giai đoạn trước nên hoàn tất trước khi bắt đầu giai đoạn tiếp theo.",
        "Incremental cho phép các hoạt động nền tảng như đặc tả, phát triển và xác nhận được thực hiện lặp lại."
      ]
    },
    {
      "id": "quiz-02.1-10",
      "chapter": 2,
      "stem": "In prototyping software development, what is a prototype?",
      "options": [
        "A program that has user interface and workable functions.",
        "A program that has user interface and may have some basic functions.",
        "A complete design that can be implement immediately.",
        "A program that has at least more features than the requirements from the customer."
      ],
      "answer": 1,
      "explanation": "Bản mẫu giúp nhóm thử ý tưởng và lấy phản hồi sớm. Đôi khi chỉ cần giao diện và vài chức năng cơ bản là đủ để người dùng hình dung cách sử dụng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-03.pdf",
        "page": 4,
        "label": "Quiz 02.1 · Quy trình phát triển phần mềm",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Mô tả nào phù hợp nhất với một bản mẫu phần mềm (prototype)?",
      "optionsVi": [
        "Chương trình có giao diện và các chức năng hoạt động được.",
        "Chương trình có giao diện và có thể có một số chức năng cơ bản.",
        "Thiết kế hoàn chỉnh có thể triển khai ngay.",
        "Chương trình có nhiều tính năng hơn yêu cầu khách hàng."
      ]
    },
    {
      "id": "quiz-02.2-1",
      "chapter": 2,
      "stem": "Software prototype can be used in _____.",
      "options": [
        "Testing process: run back-to-back tests",
        "All the other answers are correct.",
        "Options and develop UI design",
        "Requirements elicitation and validation"
      ],
      "answer": 1,
      "explanation": "Bản mẫu giúp làm rõ yêu cầu, thử các phương án giao diện và so sánh kết quả với hệ thống thật khi cả hai cùng nhận một đầu vào.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-04.pdf",
        "page": 1,
        "label": "Quiz 02.2 · Chọn quy trình cho dự án",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Có thể dùng bản mẫu phần mềm (prototype) trong những hoạt động nào?",
      "optionsVi": [
        "Quy trình kiểm thử với các phép kiểm thử đối chiếu back-to-back.",
        "Tất cả các phương án khác đều đúng.",
        "Khảo sát các lựa chọn và phát triển thiết kế giao diện người dùng.",
        "Thu thập và xác nhận yêu cầu."
      ]
    },
    {
      "id": "quiz-02.2-2",
      "chapter": 2,
      "stem": "Software development is a process of _____.",
      "options": [
        "Design and Implementation",
        "All the other answers are correct.",
        "Design, Programming and Testing",
        "Requirement Analysis, Design, Programming and Testing"
      ],
      "answer": 0,
      "explanation": "Hai công việc chính là thiết kế và lập trình. Phân tích yêu cầu và xác nhận phần mềm được xếp riêng, dù trong thực tế chúng có thể diễn ra xen kẽ.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-04.pdf",
        "page": 2,
        "label": "Quiz 02.2 · Chọn quy trình cho dự án",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Theo bài giảng, hoạt động phát triển phần mềm gồm những công việc nào?",
      "optionsVi": [
        "Thiết kế và triển khai.",
        "Tất cả các phương án khác đều đúng.",
        "Thiết kế, lập trình và kiểm thử.",
        "Phân tích yêu cầu, thiết kế, lập trình và kiểm thử."
      ]
    },
    {
      "id": "quiz-02.2-3",
      "chapter": 2,
      "stem": "For a \"fixed requirements\" project, which process should be used and the reason?",
      "options": [
        "Incremental as we can continue the whole interleaving process.",
        "Waterfall as the specification was fixed then the next stage can be carried out.",
        "Any process depended on the type of the application.",
        "All the other answers are correct."
      ],
      "answer": 3,
      "explanation": "Khi yêu cầu đã rõ, nhóm có thể dùng mô hình thác nước. Nhóm cũng có thể chia nhỏ sản phẩm và phát triển từng phần. Việc lựa chọn còn phụ thuộc vào loại ứng dụng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-04.pdf",
        "page": 2,
        "label": "Quiz 02.2 · Chọn quy trình cho dự án",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Với dự án có yêu cầu cố định, nên chọn quy trình nào và vì sao?",
      "optionsVi": [
        "Mô hình tăng dần vì các hoạt động có thể diễn ra đan xen.",
        "Mô hình thác nước vì đặc tả đã cố định nên có thể thực hiện giai đoạn tiếp theo.",
        "Bất kỳ quy trình nào, tùy loại ứng dụng.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-02.2-4",
      "chapter": 2,
      "stem": "For a \"easily get customer feedback\" project, which process should be used and the reason?",
      "options": [
        "Waterfall as the specification was fixed then the next stage can be carried out.",
        "Incremental as we can continue the whole interleaving process.",
        "Incremental as we can deliver version to version during the development",
        "All the other answers are correct."
      ],
      "answer": 2,
      "explanation": "Mô hình tăng dần cho phép khách hàng dùng thử từng phiên bản. Nhóm có thể dựa vào phản hồi đó để điều chỉnh các phần tiếp theo.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-04.pdf",
        "page": 2,
        "label": "Quiz 02.2 · Chọn quy trình cho dự án",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Nên chọn quy trình nào để dễ lấy ý kiến khách hàng trong lúc phát triển?",
      "optionsVi": [
        "Mô hình thác nước vì đặc tả đã cố định nên có thể thực hiện giai đoạn tiếp theo.",
        "Mô hình tăng dần vì các hoạt động có thể diễn ra đan xen.",
        "Mô hình tăng dần vì có thể bàn giao lần lượt các phiên bản trong quá trình phát triển.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-02.2-5",
      "chapter": 2,
      "stem": "Software specification is a process of _____.",
      "options": [
        "Requirements specification",
        "Requirements elicitation and analysis",
        "All the other answers are correct.",
        "Requirements validation"
      ],
      "answer": 2,
      "explanation": "Nhóm cần tìm hiểu nhu cầu, phân tích và viết yêu cầu thành bản đặc tả, sau đó kiểm tra lại với các bên liên quan.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-04.pdf",
        "page": 3,
        "label": "Quiz 02.2 · Chọn quy trình cho dự án",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Đặc tả phần mềm (software specification) gồm những công việc nào?",
      "optionsVi": [
        "Đặc tả yêu cầu.",
        "Thu thập và phân tích yêu cầu.",
        "Tất cả các phương án khác đều đúng.",
        "Xác nhận yêu cầu."
      ]
    },
    {
      "id": "quiz-02.2-6",
      "chapter": 2,
      "stem": "For a \"going-to-change requirements\" project, which process should be used and the reason?",
      "options": [
        "All the other answers are correct.",
        "Incremental as we can stop at anytime and go back to the specification step.",
        "Waterfall as the specification was fixed then we reject the changes.",
        "Incremental as the \"not-yet-develop\" requirements can be changed for next development iterations."
      ],
      "answer": 3,
      "explanation": "Mô hình tăng dần cho phép nhóm điều chỉnh yêu cầu của những phần chưa thực hiện sau mỗi lần nhận phản hồi.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-04.pdf",
        "page": 3,
        "label": "Quiz 02.2 · Chọn quy trình cho dự án",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Nếu yêu cầu có thể thay đổi trong quá trình phát triển, quy trình nào phù hợp và vì sao?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Mô hình tăng dần vì có thể dừng bất cứ lúc nào và quay lại bước đặc tả.",
        "Mô hình thác nước vì đặc tả đã cố định nên từ chối các thay đổi.",
        "Mô hình tăng dần vì các yêu cầu chưa được phát triển có thể thay đổi ở các vòng phát triển tiếp theo."
      ]
    },
    {
      "id": "quiz-02.2-7",
      "chapter": 2,
      "stem": "For a \"need only the full product with training\" project, which process should be used and the reason?",
      "options": [
        "Re-use oriented as we can deliver the full product.",
        "Incremental as we can only deliver the last version.",
        "All the other answers are correct.",
        "Waterfall as the product can only be delivered at the end."
      ],
      "answer": 2,
      "explanation": "Thời điểm bàn giao và cách phát triển là hai quyết định riêng. Nhóm có thể làm từng phần rồi giao một lần, dùng mô hình thác nước hoặc tái sử dụng các thành phần có sẵn.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-04.pdf",
        "page": 3,
        "label": "Quiz 02.2 · Chọn quy trình cho dự án",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Khách hàng chỉ muốn nhận sản phẩm hoàn chỉnh và được hướng dẫn sử dụng khi bàn giao. Nhóm có thể chọn quy trình nào?",
      "optionsVi": [
        "Hướng tái sử dụng vì có thể bàn giao sản phẩm đầy đủ.",
        "Mô hình tăng dần vì có thể chỉ bàn giao phiên bản cuối cùng.",
        "Tất cả các phương án khác đều đúng.",
        "Mô hình thác nước vì sản phẩm chỉ có thể được bàn giao ở cuối quy trình."
      ]
    },
    {
      "id": "quiz-02.2-8",
      "chapter": 2,
      "stem": "The most common activity in Software validation is _____.",
      "options": [
        "Requirement review, development review and software review",
        "All the other answers are correct.",
        "Software testing",
        "Development review and software testing"
      ],
      "answer": 2,
      "explanation": "Kiểm thử là cách phổ biến để kiểm tra xem phần mềm có đáp ứng nhu cầu hay không. Nhóm chạy thử với dữ liệu cụ thể rồi so sánh kết quả thực tế với kết quả mong đợi.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-04.pdf",
        "page": 4,
        "label": "Quiz 02.2 · Chọn quy trình cho dự án",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Hoạt động nào phổ biến nhất khi xác nhận phần mềm (software validation)?",
      "optionsVi": [
        "Rà soát yêu cầu, rà soát phát triển và rà soát phần mềm.",
        "Tất cả các phương án khác đều đúng.",
        "Kiểm thử phần mềm.",
        "Rà soát phát triển và kiểm thử phần mềm."
      ]
    },
    {
      "id": "quiz-02.2-9",
      "chapter": 2,
      "stem": "For a \"fixed structure/architecture\" project, which process should be used and the reason?",
      "options": [
        "All the other answers are correct.",
        "Incremental as the design and implementation are interleaved.",
        "Waterfall as the implementation is after the design step.",
        "Waterfall and incremental together for fixed architecture and fast development."
      ],
      "answer": 2,
      "explanation": "Đề ưu tiên mô hình thác nước vì nhóm hoàn tất thiết kế trước khi lập trình. Trong dự án thực tế, kiến trúc cố định vẫn có thể kết hợp với cách phát triển từng phần.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-04.pdf",
        "page": 4,
        "label": "Quiz 02.2 · Chọn quy trình cho dự án",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Khi kiến trúc hệ thống đã được xác định từ đầu, quy trình nào phù hợp nhất theo bài giảng?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Mô hình tăng dần vì thiết kế và triển khai đan xen.",
        "Mô hình thác nước vì triển khai được thực hiện sau bước thiết kế.",
        "Kết hợp Waterfall và incremental để vừa có kiến trúc cố định vừa phát triển nhanh."
      ]
    },
    {
      "id": "quiz-02.2-10",
      "chapter": 2,
      "stem": "The most activity in Software evolution is _____.",
      "options": [
        "All the other answers are correct.",
        "Fixing error after software release",
        "Upgrade (new feature, etc.)",
        "Adaptation (new environment, new device, etc.)"
      ],
      "answer": 0,
      "explanation": "Sửa lỗi, thích nghi với môi trường hoặc thiết bị mới và bổ sung chức năng đều là thay đổi sau khi phần mềm được sử dụng. Chúng cùng thuộc phạm vi tiến hóa nên chọn tất cả.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-04.pdf",
        "page": 4,
        "label": "Quiz 02.2 · Chọn quy trình cho dự án",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Tiến hóa phần mềm (software evolution) có thể bao gồm những thay đổi nào?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Sửa lỗi sau khi phát hành phần mềm.",
        "Nâng cấp, chẳng hạn bổ sung tính năng mới.",
        "Thích nghi, chẳng hạn với môi trường hoặc thiết bị mới."
      ]
    },
    {
      "id": "quiz-03.1-1",
      "chapter": 4,
      "stem": "Choose the best answer about software requirements",
      "options": [
        "Software requirements may be the basis for a bid for a contract - open to interpretation; or the basis for the contract itself - defined in detail.",
        "Software requirements are descriptions of system services and constraints on software development and operation.",
        "All the other answers are correct.",
        "Software requirements may range from a high-level abstract statement of a service/constraint to a detailed mathematical functional specification."
      ],
      "answer": 2,
      "explanation": "Yêu cầu mô tả dịch vụ và ràng buộc, có nhiều mức chi tiết. Đặc tả sơ bộ có thể phục vụ mời thầu, còn cơ sở hợp đồng cần cụ thể hơn. Ba mô tả này đều phù hợp.",
      "answerOrigin": "inferred",
      "source": {
        "path": "Quiz-05.pdf",
        "page": 1,
        "label": "Quiz 03.1 · Yêu cầu và các bên liên quan",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Chọn phát biểu phù hợp nhất về yêu cầu phần mềm.",
      "optionsVi": [
        "Yêu cầu phần mềm có thể là cơ sở dự thầu hợp đồng với cách diễn giải còn mở, hoặc là cơ sở của chính hợp đồng với nội dung được định nghĩa chi tiết.",
        "Yêu cầu phần mềm mô tả dịch vụ hệ thống và các ràng buộc trong phát triển, vận hành phần mềm.",
        "Tất cả các phương án khác đều đúng.",
        "Yêu cầu có thể trải từ phát biểu trừu tượng mức cao về dịch vụ/ràng buộc đến đặc tả chức năng toán học chi tiết."
      ]
    },
    {
      "id": "quiz-03.1-2",
      "chapter": 4,
      "stem": "Functional vs. Non-functional requirements?",
      "options": [
        "There is no relationship between them.",
        "All the other answers are correct.",
        "A functional requirement shall be together with some non-functional requirements. and vise versa.",
        "Some non-functional requirements may requires some related functional requirements."
      ],
      "answer": 3,
      "explanation": "Một yêu cầu phi chức năng có thể dẫn đến nhiều chức năng hỗ trợ. Chẳng hạn, để bảo vệ dữ liệu, hệ thống có thể cần đăng nhập, phân quyền và ghi nhật ký truy cập.",
      "answerOrigin": "inferred",
      "source": {
        "path": "Quiz-05.pdf",
        "page": 1,
        "label": "Quiz 03.1 · Yêu cầu và các bên liên quan",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Yêu cầu chức năng và phi chức năng có mối quan hệ như thế nào?",
      "optionsVi": [
        "Không có quan hệ giữa hai loại yêu cầu.",
        "Tất cả các phương án khác đều đúng.",
        "Một yêu cầu chức năng phải đi kèm một số yêu cầu phi chức năng và ngược lại.",
        "Một số yêu cầu phi chức năng có thể đòi hỏi các yêu cầu chức năng liên quan."
      ]
    },
    {
      "id": "quiz-03.1-3",
      "chapter": 4,
      "stem": "Which is the best answer for functional requirements?",
      "options": [
        "Describe functionalities or system services",
        "Always in natural languages",
        "Are classified into service, operation, method and auxiliary function",
        "All the other answers are correct."
      ],
      "answer": 0,
      "explanation": "Yêu cầu chức năng mô tả hệ thống phải làm gì. Có thể diễn đạt bằng câu chữ, sơ đồ hoặc ký pháp khác phù hợp với người đọc.",
      "answerOrigin": "inferred",
      "source": {
        "path": "Quiz-05.pdf",
        "page": 2,
        "label": "Quiz 03.1 · Yêu cầu và các bên liên quan",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Phát biểu nào phù hợp nhất về yêu cầu chức năng?",
      "optionsVi": [
        "Mô tả chức năng hoặc dịch vụ hệ thống.",
        "Luôn được viết bằng ngôn ngữ tự nhiên.",
        "Được phân thành dịch vụ, thao tác, phương thức và hàm phụ trợ.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-03.1-4",
      "chapter": 4,
      "stem": "Which of the followings are NOT non-functional requirement categories?",
      "options": [
        "All the other answers are correct.",
        "Intermodule Relationship, Cost/Price, Deadline",
        "Performance, Environmental, Operational, Regulatory, Safety",
        "Usability, Efficiency, Dependability, Security"
      ],
      "answer": 1,
      "explanation": "Giá và thời hạn giao hàng thường là điều kiện của hợp đồng. Bài giảng phân biệt các điều kiện này với những thuộc tính của phần mềm như hiệu năng, độ an toàn hay tính dễ sử dụng.",
      "answerOrigin": "inferred",
      "source": {
        "path": "Quiz-05.pdf",
        "page": 2,
        "label": "Quiz 03.1 · Yêu cầu và các bên liên quan",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Theo cách phân loại trong bài giảng, nhóm nào sau đây không thuộc các yêu cầu phi chức năng?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Quan hệ giữa các mô-đun, chi phí/giá và hạn chót.",
        "Hiệu năng, môi trường, vận hành, quy định và an toàn.",
        "Tính dễ sử dụng, hiệu quả, độ tin cậy và bảo mật."
      ]
    },
    {
      "id": "quiz-03.1-5",
      "chapter": 4,
      "stem": "Feedbacks from students about the course registration software are as follows. (1) Software should response immediately in searching schedules; (2) Software should check and answer immediately the result of a registration. Which of the following opinion of the development team is correct?",
      "options": [
        "Only care about the second statement as it is a non-functional requirement.",
        "Have to care both statements because they are all (functional/non-functional) requirements.",
        "None of the other opinions is correct.",
        "Students have no responsibility to feedback."
      ],
      "answer": 1,
      "explanation": "Cả hai ý kiến đều nêu chức năng và kỳ vọng về tốc độ. Nhóm cần làm rõ “ngay” nghĩa là bao lâu, chẳng hạn trong 2 giây khi có 500 sinh viên cùng truy cập.",
      "answerOrigin": "inferred",
      "source": {
        "path": "Quiz-05.pdf",
        "page": 2,
        "label": "Quiz 03.1 · Yêu cầu và các bên liên quan",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Sinh viên muốn hệ thống đăng ký môn học trả kết quả ngay khi tìm lịch và khi kiểm tra đăng ký. Nhóm phát triển nên xử lý hai ý kiến này thế nào?",
      "optionsVi": [
        "Chỉ quan tâm phát biểu thứ hai vì đó là yêu cầu phi chức năng.",
        "Phải quan tâm cả hai vì đều là yêu cầu chức năng hoặc phi chức năng.",
        "Không có ý kiến nào còn lại đúng.",
        "Sinh viên không có trách nhiệm phản hồi."
      ]
    },
    {
      "id": "quiz-03.1-6",
      "chapter": 4,
      "stem": "The followings are requirements for a course registering software: (1) Students shall search the course schedules; (2) The system should be operated around the clock and 7 days a week (24/7 mode) in the registration periods;(3) The confirmation of the the registration is sent to the student immediately;(4) Office staffs can add new schedule for a course. In order from 1 to 4, which requirement is functional (F) or non- functional requirement (NF)?",
      "options": [
        "NF-NF-NF-NF",
        "F-F-F-F.",
        "F-NF-F-NF.",
        "F-NF-NF-F."
      ],
      "answer": 3,
      "explanation": "Thứ tự là F–NF–NF–F. Tìm lịch và thêm lịch là chức năng. Hoạt động 24/7 là yêu cầu về độ sẵn sàng. Ở mục 3, đề nhấn mạnh thời hạn “ngay lập tức”, còn việc gửi xác nhận tự nó là một chức năng.",
      "answerOrigin": "inferred",
      "source": {
        "path": "Quiz-05.pdf",
        "page": 3,
        "label": "Quiz 03.1 · Yêu cầu và các bên liên quan",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Phân loại lần lượt bốn yêu cầu đăng ký môn. F là yêu cầu chức năng và NF là yêu cầu phi chức năng.\n(1) Tìm lịch học.\n(2) Hoạt động 24/7 trong đợt đăng ký.\n(3) Gửi xác nhận ngay lập tức.\n(4) Nhân viên thêm lịch.",
      "optionsVi": [
        "NF-NF-NF-NF",
        "F-F-F-F.",
        "F-NF-F-NF.",
        "F-NF-NF-F."
      ]
    },
    {
      "id": "quiz-03.1-7",
      "chapter": 4,
      "stem": "Choose the best answer about functional and non-functional requirements.",
      "options": [
        "Functional and Non-functional requirements are all requirements from the customers.",
        "Non-functional requirements are constraints on software and/or software development.",
        "Functional requirements are descriptions of system services.",
        "All the other answers are correct."
      ],
      "answer": 3,
      "explanation": "Yêu cầu chức năng mô tả dịch vụ. Yêu cầu phi chức năng đặt ra các thuộc tính và giới hạn mà hệ thống cần đáp ứng. Nhóm cần thống nhất cả hai loại với khách hàng và những bên liên quan.",
      "answerOrigin": "inferred",
      "source": {
        "path": "Quiz-05.pdf",
        "page": 3,
        "label": "Quiz 03.1 · Yêu cầu và các bên liên quan",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Chọn phát biểu phù hợp nhất về yêu cầu chức năng và phi chức năng.",
      "optionsVi": [
        "Yêu cầu chức năng và phi chức năng đều là yêu cầu từ khách hàng.",
        "Yêu cầu phi chức năng là ràng buộc đối với phần mềm hoặc quá trình phát triển phần mềm.",
        "Yêu cầu chức năng mô tả dịch vụ của hệ thống.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-03.1-8",
      "chapter": 4,
      "stem": "Which is the best answer for non-functional requirements?",
      "options": [
        "Define system properties and constraints such as reliability, response time and storage requirements.",
        "Are classified into product, organization and external categories.",
        "A single non-functional requirement may generate a number of related functional requirements.",
        "All the other answers are correct."
      ],
      "answer": 3,
      "explanation": "Yêu cầu phi chức năng có thể quy định độ tin cậy, thời gian phản hồi hoặc dung lượng lưu trữ. Các yêu cầu này có thể xuất phát từ sản phẩm, tổ chức hoặc quy định bên ngoài và có thể dẫn đến các chức năng hỗ trợ.",
      "answerOrigin": "inferred",
      "source": {
        "path": "Quiz-05.pdf",
        "page": 3,
        "label": "Quiz 03.1 · Yêu cầu và các bên liên quan",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Chọn phát biểu phù hợp nhất về yêu cầu phi chức năng.",
      "optionsVi": [
        "Xác định thuộc tính và ràng buộc hệ thống như độ tin cậy, thời gian phản hồi và nhu cầu lưu trữ.",
        "Được chia thành các nhóm sản phẩm, tổ chức và bên ngoài.",
        "Một yêu cầu phi chức năng có thể sinh ra nhiều yêu cầu chức năng liên quan.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-03.1-9",
      "chapter": 4,
      "stem": "Who may be your stakeholders?",
      "options": [
        "All the other answers are correct.",
        "External stakeholders",
        "End users",
        "System managers"
      ],
      "answer": 0,
      "explanation": "Bất kỳ ai có lợi ích liên quan hoặc chịu tác động từ hệ thống đều có thể là bên liên quan, kể cả người không trực tiếp dùng phần mềm.",
      "answerOrigin": "inferred",
      "source": {
        "path": "Quiz-05.pdf",
        "page": 4,
        "label": "Quiz 03.1 · Yêu cầu và các bên liên quan",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Những ai có thể là bên liên quan (stakeholder) của một hệ thống?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Các bên liên quan bên ngoài.",
        "Người dùng cuối.",
        "Người quản lý hệ thống."
      ]
    },
    {
      "id": "quiz-03.1-10",
      "chapter": 4,
      "stem": "User Requirement vs. System Requirement?",
      "options": [
        "User Requirements are requirements from customers (user interface, services, ...), System Requirements are requirements from the system (computer, network, environment, ...).",
        "User Requirements are requirements from the leaders (management functions), System Requirements are requirements from the system managers (computer, network, server, installation, ...).",
        "All the other answers are correct.",
        "User Requirements are general requirements from customers (both functional and non-functional requirements), System Requirements are specific requirements from customers (details of services/functional requirements, details of non-functional requirements)."
      ],
      "answer": 3,
      "explanation": "Yêu cầu người dùng nêu nhu cầu ở mức khái quát. Yêu cầu hệ thống mô tả chi tiết dịch vụ và các ràng buộc để nhóm có thể xây dựng, kiểm thử phần mềm. Cả hai đều có thể gồm yêu cầu chức năng và phi chức năng.",
      "answerOrigin": "inferred",
      "source": {
        "path": "Quiz-05.pdf",
        "page": 4,
        "label": "Quiz 03.1 · Yêu cầu và các bên liên quan",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Yêu cầu người dùng khác yêu cầu hệ thống ở điểm nào?",
      "optionsVi": [
        "Yêu cầu người dùng nói về giao diện và dịch vụ. Yêu cầu hệ thống nói về máy tính, mạng và môi trường vận hành.",
        "Yêu cầu người dùng do lãnh đạo nêu về chức năng quản lý. Yêu cầu hệ thống do quản trị viên nêu về máy tính, mạng, máy chủ và cài đặt.",
        "Tất cả các phương án khác đều đúng.",
        "Yêu cầu người dùng nêu tổng quát nhu cầu chức năng và phi chức năng của khách hàng. Yêu cầu hệ thống mô tả chi tiết các dịch vụ và ràng buộc tương ứng."
      ]
    },
    {
      "id": "quiz-03.2-1",
      "chapter": 4,
      "stem": "The followings are requirements for a library management software: (1) The software should be operated on Windows; (2) The software allows library staffs to track books borrowed by students; (3) The software should be available from 7:30 to 21:00 every working day; (4) The software will send a monthly report to the manager at the end of every month. In order from 1 to 4, which requirement is functional (F) or non-functional requirement (NF)?",
      "options": [
        "NF-NF-NF-NF.",
        "F-NF-F-NF.",
        "F-F-F-F.",
        "NF-F-NF-F"
      ],
      "answer": 3,
      "explanation": "Thứ tự là NF–F–NF–F. Hệ điều hành và khung giờ hoạt động là hai ràng buộc. Theo dõi sách mượn và gửi báo cáo là hai chức năng. Báo cáo vẫn là một chức năng dù được gửi theo lịch.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-06.pdf",
        "page": 1,
        "label": "Quiz 03.2 · Phân loại yêu cầu qua tình huống",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Phân loại yêu cầu quản lý thư viện. F là yêu cầu chức năng và NF là yêu cầu phi chức năng.\n(1) Chạy trên Windows.\n(2) Theo dõi sách sinh viên mượn.\n(3) Sẵn sàng 7:30–21:00 ngày làm việc.\n(4) Gửi báo cáo cho quản lý vào cuối mỗi tháng.",
      "optionsVi": [
        "NF-NF-NF-NF.",
        "F-NF-F-NF.",
        "F-F-F-F.",
        "NF-F-NF-F"
      ]
    },
    {
      "id": "quiz-03.2-2",
      "chapter": 4,
      "stem": "Who are your stakeholders for a movie ticket selling software and why?",
      "options": [
        "Theatre managers - they require the software with some requirements",
        "Security staffs - they tell us what they want/like about the software",
        "Audiences - they provide software requirements",
        "All the other answers are correct."
      ],
      "answer": 0,
      "explanation": "Quản lý rạp trực tiếp nêu yêu cầu cho phần mềm. Khán giả và nhân viên an ninh cũng có thể là bên liên quan nếu hệ thống ảnh hưởng đến họ. Hãy xét cả lý do đi kèm mỗi lựa chọn.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-06.pdf",
        "page": 1,
        "label": "Quiz 03.2 · Phân loại yêu cầu qua tình huống",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Ai là bên liên quan của phần mềm bán vé xem phim và vì sao?",
      "optionsVi": [
        "Người quản lý rạp vì họ đưa ra một số yêu cầu đối với phần mềm.",
        "Nhân viên bảo vệ vì họ cho biết điều họ muốn hoặc thích ở phần mềm.",
        "Khán giả vì họ cung cấp yêu cầu phần mềm.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-03.2-3",
      "chapter": 4,
      "stem": "Which is NOT correct about software requirements",
      "options": [
        "Software requirements may be very detailed for helping the developers in developing the software.",
        "Customer constraints such as the personality of the developers are not requirements.",
        "The developers have to add their idea about the software into the requirements when they know how to develop the software.",
        "All the other answers are correct."
      ],
      "answer": null,
      "explanation": "Quiz gốc đánh dấu phát biểu đầu tiên là sai. Tuy nhiên, yêu cầu hệ thống thường phải đủ chi tiết để lập trình và kiểm thử. Việc nhà phát triển tự ý thêm yêu cầu khi chưa thống nhất với các bên liên quan cũng thiếu cơ sở. Vì vậy, câu này chưa có đáp án duy nhất đáng tin cậy.",
      "answerOrigin": "source-disputed",
      "source": {
        "path": "Quiz-06.pdf",
        "page": 2,
        "label": "Quiz 03.2 · Phân loại yêu cầu qua tình huống",
        "question": 3
      },
      "ocr": false,
      "sourceAnswer": 0,
      "stemVi": "Phát biểu nào không đúng về yêu cầu phần mềm?",
      "optionsVi": [
        "Yêu cầu phần mềm có thể rất chi tiết để hỗ trợ nhà phát triển xây dựng phần mềm.",
        "Các ràng buộc của khách hàng như tính cách nhà phát triển không phải yêu cầu.",
        "Nhà phát triển phải thêm ý tưởng của mình vào yêu cầu khi họ biết cách xây dựng phần mềm.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-03.2-4",
      "chapter": 4,
      "stem": "Which is NOT correct about functional and non-functional requirements",
      "options": [
        "They are all from customer.",
        "They are all requirements.",
        "Non-functional requirements can be reformed to be functional requirements.",
        "Some non-functional requirements may requires some related functional requirements."
      ],
      "answer": 2,
      "explanation": "NFR có thể sinh ra chức năng hỗ trợ, nhưng không có nghĩa mọi ràng buộc có thể chuyển hoàn toàn thành FR. Ví dụ thêm đăng nhập chưa thay thế được một tiêu chí thời gian phản hồi hay độ sẵn sàng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-06.pdf",
        "page": 2,
        "label": "Quiz 03.2 · Phân loại yêu cầu qua tình huống",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Nhận định nào sai về yêu cầu chức năng và yêu cầu phi chức năng?",
      "optionsVi": [
        "Tất cả đều đến từ khách hàng.",
        "Tất cả đều là yêu cầu.",
        "Yêu cầu phi chức năng có thể được biến đổi thành yêu cầu chức năng.",
        "Một số yêu cầu phi chức năng có thể đòi hỏi các yêu cầu chức năng liên quan."
      ]
    },
    {
      "id": "quiz-03.2-5",
      "chapter": 4,
      "stem": "Who are your stakeholders for a university smart lighting software and why?",
      "options": [
        "Students - they provide what they feel about how beautiful the campus is",
        "Guesses of the university - they require the software with some requirements",
        "Security staffs - they tell us what they want to control the light in the campus",
        "All the other answers are correct."
      ],
      "answer": 2,
      "explanation": "Nhân viên bảo vệ có nhu cầu trực tiếp điều khiển đèn. Sinh viên và khách cũng có thể chịu ảnh hưởng của hệ thống, nhưng lý do đi kèm phương án về bảo vệ rõ ràng nhất.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-06.pdf",
        "page": 2,
        "label": "Quiz 03.2 · Phân loại yêu cầu qua tình huống",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Ai là bên liên quan của hệ thống chiếu sáng thông minh trong trường và vì sao?",
      "optionsVi": [
        "Sinh viên vì họ cho biết cảm nhận về vẻ đẹp khuôn viên trường.",
        "Khách đến trường vì họ đưa ra một số yêu cầu đối với phần mềm.",
        "Nhân viên bảo vệ vì họ cho biết nhu cầu điều khiển đèn trong khuôn viên.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-03.2-6",
      "chapter": 4,
      "stem": "The followings are requirements for a personal money management mobile app: (1) The app should be provided on Android and iOS device; (2) The app should be small and fast; (3) The app can be operated by only left or right hand; (4) The app should be free. In order from 1 to 4, which requirement is functional (F) or non-functional requirement (NF) or not a software requirement (NR)?",
      "options": [
        "NF-NF-NF-NR",
        "F-F-F-NR.",
        "F-NF-NF-F.",
        "F-NF-NR-F."
      ],
      "answer": 0,
      "explanation": "Thứ tự là NF–NF–NF–NR. Nền tảng, kích thước, tốc độ và khả năng thao tác bằng một tay đều là ràng buộc. Theo cách phân loại của đề, “miễn phí” là điều kiện kinh doanh.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-06.pdf",
        "page": 3,
        "label": "Quiz 03.2 · Phân loại yêu cầu qua tình huống",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Phân loại yêu cầu ứng dụng quản lý tiền cá nhân thành F, NF hoặc NR. F là yêu cầu chức năng, NF là yêu cầu phi chức năng và NR là điều kiện ngoài phạm vi phần mềm.\n(1) Có trên Android và iOS.\n(2) Nhỏ và nhanh.\n(3) Dùng được bằng một tay, trái hoặc phải.\n(4) Miễn phí.",
      "optionsVi": [
        "NF-NF-NF-NR",
        "F-F-F-NR.",
        "F-NF-NF-F.",
        "F-NF-NR-F."
      ]
    },
    {
      "id": "quiz-03.2-7",
      "chapter": 4,
      "stem": "The followings are requirements for a movie ticket selling software: (1) An audience can search for a movie schedule; (2) The software shall be operated on web and shall be operated all the time (24/7 mode); (3) The audience can cancel the ticket and get the refund; (4) The movie theatre manager can add movie schedule for a movie. In order from 1 to 4, which requirement is functional (F) or non-functional requirement (NF)?",
      "options": [
        "F-NF-NF-F.",
        "F-F-F-F.",
        "F-NF-F-F.",
        "NF-NF-NF-NF"
      ],
      "answer": 2,
      "explanation": "Thứ tự là F–NF–F–F. Tìm lịch, hủy vé, hoàn tiền và thêm lịch đều là chức năng. Chạy trên web và hoạt động liên tục là hai ràng buộc về nền tảng và độ sẵn sàng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-06.pdf",
        "page": 3,
        "label": "Quiz 03.2 · Phân loại yêu cầu qua tình huống",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Phân loại yêu cầu bán vé. F là yêu cầu chức năng và NF là yêu cầu phi chức năng.\n(1) Tìm lịch chiếu.\n(2) Chạy trên web 24/7.\n(3) Hủy vé và hoàn tiền.\n(4) Quản lý thêm lịch chiếu.",
      "optionsVi": [
        "F-NF-NF-F.",
        "F-F-F-F.",
        "F-NF-F-F.",
        "NF-NF-NF-NF"
      ]
    },
    {
      "id": "quiz-03.2-8",
      "chapter": 4,
      "stem": "Which of the followings are better requirement representation? (1A) The app should be provided on Android and iOS device; (1B) The app is multi-platform; (2A) The app should be small and fast; (2B) The app size is maximum 200MB and should be response to any touch in within 1 second?",
      "options": [
        "1B and 2A.",
        "1B and 2B",
        "1A and 2A.",
        "1A and 2B."
      ],
      "answer": 3,
      "explanation": "1A nêu rõ hai nền tảng cần hỗ trợ. 2B đưa ra hai giới hạn có thể đo được là 200 MB và 1 giây. Các từ “nhiều”, “nhỏ” và “nhanh” dễ khiến mỗi người hiểu theo một cách.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-06.pdf",
        "page": 4,
        "label": "Quiz 03.2 · Phân loại yêu cầu qua tình huống",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Trong mỗi cặp yêu cầu sau, cách viết nào rõ hơn và dễ kiểm tra hơn?\n1A. Ứng dụng chạy trên Android và iOS.\n1B. Ứng dụng chạy trên nhiều nền tảng.\n2A. Ứng dụng nhỏ và nhanh.\n2B. Ứng dụng chiếm tối đa 200 MB và phản hồi mỗi thao tác chạm trong vòng 1 giây.",
      "optionsVi": [
        "1B và 2A.",
        "1B và 2B.",
        "1A và 2A.",
        "1A và 2B."
      ]
    },
    {
      "id": "quiz-03.2-9",
      "chapter": 4,
      "stem": "The followings are requirements for a smart lighting software: (1) The light in an empty room should be turned off automatically; (2) When a group of person appears in a corridors of a building at night, the light should be on; (3) At any time, a security guy can turn on or off the light in any room in the building; (4) For every 6 months, all the light bulbs should be replaced. In order from 1 to 4, which requirement is functional (F) or non-functional requirement (NF) or not a software requirement (NR)?",
      "options": [
        "F-NF-NF-F.",
        "F-NF-NR-F.",
        "F-F-F-NR.",
        "NF-NF-NR-NF"
      ],
      "answer": 2,
      "explanation": "Ba mục đầu đều yêu cầu hệ thống điều khiển đèn nên được xếp vào nhóm F. Thay bóng đèn là việc bảo trì thiết bị nên được xếp vào nhóm NR. Nếu đề yêu cầu phần mềm nhắc lịch thay bóng, chức năng nhắc lịch sẽ thuộc nhóm F.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-06.pdf",
        "page": 4,
        "label": "Quiz 03.2 · Phân loại yêu cầu qua tình huống",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Phân loại yêu cầu chiếu sáng thành F, NF hoặc NR. F là yêu cầu chức năng, NF là yêu cầu phi chức năng và NR là điều kiện ngoài phạm vi phần mềm.\n(1) Tắt đèn phòng trống.\n(2) Bật đèn hành lang khi có người ban đêm.\n(3) Bảo vệ có thể bật/tắt đèn bất kỳ phòng nào.\n(4) Thay bóng mỗi sáu tháng.",
      "optionsVi": [
        "F-NF-NF-F.",
        "F-NF-NR-F.",
        "F-F-F-NR.",
        "NF-NF-NR-NF"
      ]
    },
    {
      "id": "quiz-03.2-10",
      "chapter": 4,
      "stem": "The followings are requirements for a child tracking app: (1) The app sends an alert message to the parent when the child is out of the safe zone; (2) The app sends the locations of the child to the parent regularly; (3) The app allows the child to call the parent just by pressing one button; (4) The app cannot be off at any time. In order from 1 to 4, which requirement is functional (F) or non-functional requirement (NF)?",
      "options": [
        "F-NF-F-F.",
        "NF-NF-NF-NF",
        "F-NF-NF-F.",
        "F-F-F-NF."
      ],
      "answer": 3,
      "explanation": "Thứ tự là F–F–F–NF. Cảnh báo, gửi vị trí và gọi điện là các chức năng. Việc ứng dụng phải luôn hoạt động là một ràng buộc về vận hành.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-06.pdf",
        "page": 5,
        "label": "Quiz 03.2 · Phân loại yêu cầu qua tình huống",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Phân loại yêu cầu theo dõi trẻ. F là yêu cầu chức năng và NF là yêu cầu phi chức năng.\n(1) Cảnh báo cha mẹ khi trẻ ra khỏi vùng an toàn.\n(2) Gửi vị trí định kỳ.\n(3) Cho trẻ gọi cha mẹ bằng một nút.\n(4) Ứng dụng không thể tắt bất kỳ lúc nào.",
      "optionsVi": [
        "F-NF-F-F.",
        "NF-NF-NF-NF",
        "F-NF-NF-F.",
        "F-F-F-NF."
      ]
    },
    {
      "id": "quiz-04.1-1",
      "chapter": 4,
      "stem": "Choose the best answers about use-case.",
      "options": [
        "Use-case diagram is to show the set of use-cases.",
        "The set of use-cases of a system represent all interactions between actors and the system.",
        "All of the other answers are correct.",
        "A use-case is a scenario representing interactions between actors and the system."
      ],
      "answer": 2,
      "explanation": "Một ca sử dụng (use case) mô tả cách tác nhân tương tác với hệ thống để đạt mục tiêu. Sơ đồ tập hợp các ca sử dụng giúp người đọc thấy toàn cảnh các tương tác đó.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-07.pdf",
        "page": 1,
        "label": "Quiz 04.1 · Thu thập và đặc tả yêu cầu",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Chọn phát biểu phù hợp nhất về use case.",
      "optionsVi": [
        "Sơ đồ ca sử dụng thể hiện tập các use case.",
        "Tập use case của hệ thống biểu diễn mọi tương tác giữa actor và hệ thống.",
        "Tất cả các phương án khác đều đúng.",
        "Use case là một kịch bản biểu diễn tương tác giữa actor và hệ thống."
      ]
    },
    {
      "id": "quiz-04.1-2",
      "chapter": 4,
      "stem": "Generic activities common to all requirement engineering processes?",
      "options": [
        "Research – Interview – Representation – Synthesis.",
        "Prototyping – Discussion – Development – Testing.",
        "Elicitation - Analysis - Validation - Management.",
        "All of the other answers are correct."
      ],
      "answer": 2,
      "explanation": "Nhóm thu thập, phân tích, xác nhận và quản lý yêu cầu. Các hoạt động này có thể lặp lại khi nhóm phát hiện nhu cầu mới.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-07.pdf",
        "page": 2,
        "label": "Quiz 04.1 · Thu thập và đặc tả yêu cầu",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Kỹ nghệ yêu cầu (requirements engineering) gồm các hoạt động chính nào?",
      "optionsVi": [
        "Nghiên cứu → Phỏng vấn → Biểu diễn → Tổng hợp.",
        "Làm mẫu thử → Thảo luận → Phát triển → Kiểm thử.",
        "Thu thập → Phân tích → Xác nhận → Quản lý.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-04.1-3",
      "chapter": 4,
      "stem": "Problems to work with stakeholders?",
      "options": [
        "Different stakeholders may have conflicting requirements.",
        "Stakeholders don't know what they really want.",
        "All of the other answers are correct.",
        "Stakeholders express requirements in their own terms."
      ],
      "answer": 2,
      "explanation": "Có người chưa xác định được mình cần gì. Có người dùng thuật ngữ chuyên ngành khó hiểu. Đôi khi hai bên còn đưa ra những yêu cầu trái ngược nhau.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-07.pdf",
        "page": 2,
        "label": "Quiz 04.1 · Thu thập và đặc tả yêu cầu",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Khi làm việc với các bên liên quan, nhóm có thể gặp những khó khăn nào?",
      "optionsVi": [
        "Các stakeholder khác nhau có thể có yêu cầu xung đột.",
        "Stakeholder không biết họ thực sự muốn gì.",
        "Tất cả các phương án khác đều đúng.",
        "Stakeholder diễn đạt yêu cầu bằng thuật ngữ riêng của họ."
      ]
    },
    {
      "id": "quiz-04.1-4",
      "chapter": 4,
      "stem": "Which is the common process in requirement elicitation and analysis?",
      "options": [
        "Discovery - Validation - Classification and Organization - Specification.",
        "Discovery - Classification and Organization - Prioritization and Negotiation - Specification.",
        "Discovery - Classification and Organization - Specification - Validation.",
        "Discovery - Classification and Organization - Validation - Specification."
      ],
      "answer": 1,
      "explanation": "Trước tiên, nhóm tìm hiểu rồi phân loại nhu cầu. Khi có yêu cầu xung đột, nhóm cần xác định ưu tiên và thương lượng trước khi viết đặc tả. Các bước này có thể lặp lại.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-07.pdf",
        "page": 2,
        "label": "Quiz 04.1 · Thu thập và đặc tả yêu cầu",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Trình tự chung trong thu thập và phân tích yêu cầu là gì?",
      "optionsVi": [
        "Khám phá → Xác nhận → Phân loại và tổ chức → Đặc tả.",
        "Khám phá → Phân loại và tổ chức → Ưu tiên và thương lượng → Đặc tả.",
        "Khám phá → Phân loại và tổ chức → Đặc tả → Xác nhận.",
        "Khám phá → Phân loại và tổ chức → Xác nhận → Đặc tả."
      ]
    },
    {
      "id": "quiz-04.1-5",
      "chapter": 4,
      "stem": "Which of the following a use-case scenario shall describe?",
      "options": [
        "Normal flow of events and abnormal flow (what can go wrong).",
        "Starting situation.",
        "All of the other answers are correct.",
        "State when the scenario finishes."
      ],
      "answer": 2,
      "explanation": "Tình huống khởi đầu, luồng bình thường, ngoại lệ và trạng thái khi kết thúc đều cần thiết để hiểu tình huống. Slide còn đề cập hoạt động đồng thời. Vì vậy cả ba lựa chọn nội dung đều phù hợp.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-07.pdf",
        "page": 3,
        "label": "Quiz 04.1 · Thu thập và đặc tả yêu cầu",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Một kịch bản sử dụng (use-case scenario) cần mô tả những gì?",
      "optionsVi": [
        "Diễn biến bình thường và những tình huống có thể xảy ra sự cố.",
        "Tình huống bắt đầu.",
        "Tất cả các phương án khác đều đúng.",
        "Trạng thái khi kịch bản kết thúc."
      ]
    },
    {
      "id": "quiz-04.1-6",
      "chapter": 4,
      "stem": "Which of the following about software requirement specification (SRS) is CORRECT?",
      "options": [
        "It is also a design document.",
        "It is the official statement of what is required of the system developers.",
        "It has to have all the test cases and instructions of how to validate the software.",
        "It has to have all graphical user interfaces (GUI)."
      ],
      "answer": 1,
      "explanation": "SRS là phát biểu chính thức về những gì nhà phát triển phải đáp ứng. Nó gồm yêu cầu người dùng và yêu cầu hệ thống. Không bắt buộc chứa mọi GUI hoặc mọi ca kiểm thử, và không phải tài liệu thiết kế chi tiết.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-07.pdf",
        "page": 3,
        "label": "Quiz 04.1 · Thu thập và đặc tả yêu cầu",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Nhận định nào đúng về tài liệu đặc tả yêu cầu phần mềm (SRS)?",
      "optionsVi": [
        "Cũng là một tài liệu thiết kế.",
        "Tài liệu chính thức mô tả những gì nhóm phát triển cần xây dựng.",
        "Phải có mọi ca kiểm thử và hướng dẫn cách xác nhận phần mềm.",
        "Phải có mọi giao diện đồ họa người dùng, GUI."
      ]
    },
    {
      "id": "quiz-04.1-7",
      "chapter": 4,
      "stem": "Which of the following is mostly NEVER used in describing a requirement?",
      "options": [
        "Graphical notation language (ex. UML)",
        "Audio and video.",
        "Natural and mathematic languages.",
        "Programming-like language."
      ],
      "answer": 1,
      "explanation": "Bản ghi âm hoặc video giúp thu thập thông tin khi phỏng vấn. Khi viết đặc tả, nhóm thường dùng câu chữ, biểu mẫu, sơ đồ hoặc ký hiệu toán học.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-07.pdf",
        "page": 3,
        "label": "Quiz 04.1 · Thu thập và đặc tả yêu cầu",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Hình thức nào sau đây ít được dùng để viết bản đặc tả yêu cầu chính thức?",
      "optionsVi": [
        "Ngôn ngữ ký pháp đồ họa, ví dụ UML.",
        "Âm thanh và video.",
        "Ngôn ngữ tự nhiên và toán học.",
        "Ngôn ngữ tương tự ngôn ngữ lập trình."
      ]
    },
    {
      "id": "quiz-04.1-8",
      "chapter": 4,
      "stem": "Which of the following techniques are used in requirement validation?",
      "options": [
        "All of the other answers are correct.",
        "Requirement review, prototyping and test-case generation.",
        "User confirmation and prototyping.",
        "Requirement review and user feedback."
      ],
      "answer": 1,
      "explanation": "Rà soát giúp phát hiện mâu thuẫn. Bản mẫu giúp người dùng kiểm tra xem nhóm đã hiểu đúng nhu cầu chưa. Viết ca kiểm thử giúp phát hiện yêu cầu còn mơ hồ.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-07.pdf",
        "page": 4,
        "label": "Quiz 04.1 · Thu thập và đặc tả yêu cầu",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Có thể dùng những kỹ thuật nào để xác nhận yêu cầu?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Rà soát yêu cầu, tạo bản mẫu và xây dựng ca kiểm thử.",
        "Người dùng xác nhận và làm mẫu thử.",
        "Rà soát yêu cầu và phản hồi từ người dùng."
      ]
    },
    {
      "id": "quiz-04.1-9",
      "chapter": 4,
      "stem": "Which of the following the requirement validation shall validates?",
      "options": [
        "Validity – Does the system provide the functions which best support the customer’s needs?",
        "All of the other answers are correct.",
        "Consistency – Are there any requirements conflicts?",
        "Realism – Can the requirements be implemented given available budget and technology."
      ],
      "answer": 1,
      "explanation": "Nhóm cần xét xem yêu cầu có đúng nhu cầu, có mâu thuẫn với nhau và có khả thi với nguồn lực hiện có hay không. Ngoài ra, yêu cầu cần đầy đủ và kiểm chứng được.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-07.pdf",
        "page": 4,
        "label": "Quiz 04.1 · Thu thập và đặc tả yêu cầu",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Khi xác nhận yêu cầu, nhóm cần kiểm tra những tiêu chí nào?",
      "optionsVi": [
        "Tính hợp lệ. Hệ thống có cung cấp các chức năng hỗ trợ tốt nhất nhu cầu khách hàng không?",
        "Tất cả các phương án khác đều đúng.",
        "Tính nhất quán. Có xung đột giữa các yêu cầu không?",
        "Tính thực tế. Có thể triển khai các yêu cầu với ngân sách và công nghệ hiện có không?"
      ]
    },
    {
      "id": "quiz-04.1-10",
      "chapter": 4,
      "stem": "Who are NOT stakeholders of a software?",
      "options": [
        "Managers.",
        "System operators.",
        "Developers.",
        "Users."
      ],
      "answer": null,
      "explanation": "Quiz gốc chọn nhà phát triển. Tuy nhiên, nhà phát triển cũng có thể tác động đến hệ thống hoặc chịu ảnh hưởng từ nó. Đề chưa nêu đủ bối cảnh để loại trừ nhóm này.",
      "answerOrigin": "source-disputed",
      "source": {
        "path": "Quiz-07.pdf",
        "page": 4,
        "label": "Quiz 04.1 · Thu thập và đặc tả yêu cầu",
        "question": 10
      },
      "ocr": false,
      "sourceAnswer": 2,
      "stemVi": "Trong các nhóm sau, ai không được xem là bên liên quan của phần mềm?",
      "optionsVi": [
        "Người quản lý.",
        "Người vận hành hệ thống.",
        "Nhà phát triển.",
        "Người dùng."
      ]
    },
    {
      "id": "quiz-04.2-1",
      "chapter": 4,
      "stem": "A Library management system has the following abstract requirements. (1) The readers can borrow books from the library by self-checkout; (2) The librarians can track the borrowed books; (3) The librarians can add or remove books from the library; (4) The system generates reports for the manager monthly. Which of the following is correct?",
      "options": [
        "The actor Reader interacts with the use-case Borrow books.",
        "The actor Librarian interacts with the use-case Track the borrowed books.",
        "Actors: Reader, Manager, Librarian.",
        "All of the other answers are correct."
      ],
      "answer": 3,
      "explanation": "Độc giả mượn sách, thủ thư theo dõi sách đã mượn và quản lý nhận báo cáo. Mỗi vai trò gắn với một tương tác cụ thể trong hệ thống.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-08.pdf",
        "page": 1,
        "label": "Quiz 04.2 · Phân tích ca sử dụng và đặc tả",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Thư viện cho độc giả tự mượn sách, thủ thư theo dõi và thêm/xóa sách, hệ thống báo cáo tháng cho quản lý. Phát biểu nào đúng?",
      "optionsVi": [
        "Actor Bạn đọc tương tác với use case Mượn sách.",
        "Actor Thủ thư tương tác với use case Theo dõi sách đang được mượn.",
        "Các actor gồm Bạn đọc, Người quản lý và Thủ thư.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-04.2-2",
      "chapter": 4,
      "stem": "A Personal money management app has the following abstract requirements. (1) The owner registers for the first time; (2) The owner can declare all personal payments to the app; (3) The app can show to the owner an analysis about his/her spending at anytime. Which of the following is correct?",
      "options": [
        "The actor Mobile phone interacts with the use-case Register to register the owner to the app.",
        "All of the other answers are correct.",
        "The use-cases are Register, Declare expenses; and Analyse spending.",
        "Actors: Owner and the Mobile phone."
      ],
      "answer": 2,
      "explanation": "Người dùng cần đăng ký, ghi lại khoản chi và xem phân tích chi tiêu. Điện thoại chỉ là thiết bị chạy ứng dụng trong tình huống này.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-08.pdf",
        "page": 2,
        "label": "Quiz 04.2 · Phân tích ca sử dụng và đặc tả",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Ứng dụng quản lý tiền cho chủ sở hữu đăng ký, khai báo chi tiêu và xem phân tích. Phát biểu nào đúng?",
      "optionsVi": [
        "Actor Điện thoại di động tương tác với use case Đăng ký để đăng ký chủ sở hữu vào ứng dụng.",
        "Tất cả các phương án khác đều đúng.",
        "Các use case gồm Đăng ký, Khai báo khoản chi và Phân tích chi tiêu.",
        "Các actor gồm Chủ sở hữu và Điện thoại di động."
      ]
    },
    {
      "id": "quiz-04.2-3",
      "chapter": 4,
      "stem": "A Smoke detector system has the following abstract requirements. (1) The users can configure the detector in high-/normal-/low-sensitive modes; (2) The system shall be always in smoke detecting mode, and turn on the alarm for smoke until there is no more smoke; (3) In connection to the telephone line, a call with recorded voice will be called to the national fire hot line (ex. phone number 114). Which of the following is correct?",
      "options": [
        "The actor User can turn the alarm off.",
        "Actors: User, Fire Station.",
        "The actor User interacts with the use-case Configure smoke sensitive mode.",
        "All of the other answers are correct."
      ],
      "answer": 2,
      "explanation": "Đề nêu trực tiếp việc người dùng điều chỉnh độ nhạy. Đề chưa cho biết người dùng có quyền tắt chuông hay hệ thống giao tiếp với tổng đài qua giao diện nào.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-08.pdf",
        "page": 2,
        "label": "Quiz 04.2 · Phân tích ca sử dụng và đặc tả",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Người dùng có thể chọn độ nhạy của máy báo khói. Máy luôn theo dõi, phát chuông đến khi hết khói và tự gọi đường dây cứu hỏa bằng lời nhắn ghi âm. Nhận định nào có căn cứ rõ nhất?",
      "optionsVi": [
        "Actor Người dùng có thể tắt báo động.",
        "Các actor gồm Người dùng và Trạm cứu hỏa.",
        "Actor Người dùng tương tác với use case Cấu hình độ nhạy phát hiện khói.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-04.2-4",
      "chapter": 4,
      "stem": "Choose the WRONG answers about use-case.",
      "options": [
        "The set of use-cases of a system represent all interactions between actors and the system.",
        "A use-case description has to include all test-cases to validate the use-case.",
        "A use-case has to have an actor to trigger it.",
        "A use-case is a scenario representing interactions between actors and the system."
      ],
      "answer": null,
      "explanation": "Quiz gốc bác bỏ nhận định rằng mọi ca sử dụng đều cần một tác nhân kích hoạt, vì tác vụ có thể tự chạy theo lịch. Tuy nhiên, đòi hỏi mỗi ca sử dụng chứa mọi ca kiểm thử cũng quá chặt. Có nhiều hơn một lựa chọn gây tranh luận.",
      "answerOrigin": "source-disputed",
      "source": {
        "path": "Quiz-08.pdf",
        "page": 3,
        "label": "Quiz 04.2 · Phân tích ca sử dụng và đặc tả",
        "question": 4
      },
      "ocr": false,
      "sourceAnswer": 2,
      "stemVi": "Nhận định nào sai về ca sử dụng (use case)?",
      "optionsVi": [
        "Tập use case của hệ thống biểu diễn mọi tương tác giữa actor và hệ thống.",
        "Mô tả use case phải chứa mọi ca kiểm thử dùng để xác nhận use case đó.",
        "Use case bắt buộc phải có actor kích hoạt.",
        "Use case là một kịch bản biểu diễn tương tác giữa actor và hệ thống."
      ]
    },
    {
      "id": "quiz-04.2-5",
      "chapter": 4,
      "stem": "For the following situation, which of the answer is INCORRECT? \"Setup consultation allows two or more doctors, working in different offices, to view the same record at the same time. One doctor initiates the consultation by choosing the people involved from a drop-down menu of doctors who are online. The patient record is then displayed on their screens but only the initiating doctor can edit the record. In addition, a text chat window is created to help coordinate actions. It is assumed that a phone conference for voice communication will be separately set up.\"",
      "options": [
        "The infrastructure manager, if any, should be one of our stakeholders.",
        "It is a use-case.",
        "There is a lot of work to implement this feature.",
        "Actors are Doctor and Patient."
      ],
      "answer": 3,
      "explanation": "Bác sĩ trực tiếp xem và sửa hồ sơ. Bệnh nhân có liên quan đến dữ liệu, nhưng trong tình huống này họ không thao tác với hệ thống nên chưa được xem là tác nhân của ca hội chẩn.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-08.pdf",
        "page": 3,
        "label": "Quiz 04.2 · Phân tích ca sử dụng và đặc tả",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Trong chức năng hội chẩn, nhiều bác sĩ xem cùng hồ sơ, chỉ người khởi tạo được sửa, có chat văn bản và cuộc gọi thoại được thiết lập riêng. Phát biểu nào sai?",
      "optionsVi": [
        "Người quản lý hạ tầng, nếu có, nên là một stakeholder.",
        "Đây là một use case.",
        "Có rất nhiều công việc cần thực hiện để triển khai tính năng này.",
        "Các actor là Bác sĩ và Bệnh nhân."
      ]
    },
    {
      "id": "quiz-04.2-6",
      "chapter": 4,
      "stem": "In discovering requirements from a on-duty person, which of the following should be used?",
      "options": [
        "Stop the person to interview.",
        "Observe to discover scenario/requirement.",
        "All of that of the other answers with concerns.",
        "Read the documentation about the work/duty to discover scenario/requirement."
      ],
      "answer": 2,
      "explanation": "Có thể phối hợp quan sát, đọc tài liệu và phỏng vấn. Nếu người thực hiện đang làm việc cần tập trung, hãy quan sát trước rồi hỏi lại vào thời điểm phù hợp.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-08.pdf",
        "page": 4,
        "label": "Quiz 04.2 · Phân tích ca sử dụng và đặc tả",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Muốn tìm yêu cầu từ một người đang làm nhiệm vụ, nên dùng phương pháp nào?",
      "optionsVi": [
        "Yêu cầu người đó dừng công việc để phỏng vấn.",
        "Quan sát để khám phá kịch bản hoặc yêu cầu.",
        "Có thể dùng tất cả các cách còn lại, đồng thời cân nhắc các vấn đề liên quan.",
        "Đọc tài liệu về công việc hoặc nhiệm vụ để khám phá kịch bản hoặc yêu cầu."
      ]
    },
    {
      "id": "quiz-04.2-7",
      "chapter": 4,
      "stem": "The following are abstract requirements of a movie ticket selling software. (1) The audience can register to be a member, search for the schedule, book tickets and print tickets; (2) The movie theatre manager can add movie schedules, exports management reports; (3) The CEO can read the ticket selling report sent to by the Movie theatre manager. Which of the following is correct?",
      "options": [
        "The actor Movie theatre manager is actually the actor Ticketing staff.",
        "Use-cases: Register membership, Search for schedule, Book tickets, Print tickets, Add schedules, Export management report.",
        "Actors: Audience, Movie theatre manager, CEO, selling ticket staff.",
        "All of the other answers are correct."
      ],
      "answer": 1,
      "explanation": "Khán giả và quản lý rạp trực tiếp dùng sáu chức năng đã nêu. Giám đốc nhận báo cáo qua quản lý nên chưa thể kết luận giám đốc trực tiếp sử dụng phần mềm.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-08.pdf",
        "page": 4,
        "label": "Quiz 04.2 · Phân tích ca sử dụng và đặc tả",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Khán giả có thể đăng ký thành viên, tìm lịch chiếu, đặt và in vé. Quản lý rạp thêm lịch chiếu, xuất báo cáo và gửi cho giám đốc đọc. Nhận định nào đúng?",
      "optionsVi": [
        "Actor Người quản lý rạp thực ra là actor Nhân viên bán vé.",
        "Các use case gồm Đăng ký thành viên, Tìm lịch chiếu, Đặt vé, In vé, Thêm lịch chiếu và Xuất báo cáo quản lý.",
        "Các actor gồm Khán giả, Người quản lý rạp, CEO và Nhân viên bán vé.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-04.2-8",
      "chapter": 4,
      "stem": "The followings are requirements for a child tracking app: (1) The app sends an alert message to the parent when the child is out of the safe zone; (2) The app sends the locations of the child to the parent regularly; (3) The app allows the child to call the parent just by pressing one button; (4) The app cannot be off at any time. Which of the following is correct?",
      "options": [
        "All of the other answers are correct.",
        "The use-cases are Alert the parent, Send location; Call the parent; and Stop the app.",
        "Actors: Owner (The child) and the App.",
        "The use-case Send location can be triggered automatically by the system (a timer/scheduler)."
      ],
      "answer": 3,
      "explanation": "Bộ lập lịch có thể tự kích hoạt việc gửi vị trí. Ứng dụng chính là hệ thống đang xét. Đề cũng không yêu cầu chức năng dừng ứng dụng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-08.pdf",
        "page": 5,
        "label": "Quiz 04.2 · Phân tích ca sử dụng và đặc tả",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Ứng dụng phải luôn hoạt động, cảnh báo khi trẻ ra khỏi vùng an toàn, gửi vị trí định kỳ và cho trẻ gọi cha mẹ bằng một nút bấm. Nhận định nào đúng?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Các use case gồm Cảnh báo phụ huynh, Gửi vị trí, Gọi phụ huynh và Dừng ứng dụng.",
        "Các actor gồm Chủ sở hữu, tức Trẻ em, và Ứng dụng.",
        "Use case Gửi vị trí có thể được hệ thống tự động kích hoạt bằng bộ định thời hoặc bộ lập lịch."
      ]
    },
    {
      "id": "quiz-04.2-9",
      "chapter": 4,
      "stem": "Which is the best answer about languages for describing the requirements?",
      "options": [
        "Graphical notation languages as they are fun.",
        "Natural languages when they are easy to be understood.",
        "All the other answers are NOT quite correct.",
        "Mathematical languages as they are always correct."
      ],
      "answer": 2,
      "explanation": "Cần chọn cách mô tả phù hợp với người đọc, loại yêu cầu và độ chính xác cần thiết. Ký hiệu toán học có thể giảm mơ hồ, nhưng một công thức chính xác vẫn có thể mô tả sai nhu cầu.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-08.pdf",
        "page": 5,
        "label": "Quiz 04.2 · Phân tích ca sử dụng và đặc tả",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Chọn nhận định phù hợp nhất về ngôn ngữ mô tả yêu cầu.",
      "optionsVi": [
        "Ngôn ngữ ký pháp đồ họa vì chúng thú vị.",
        "Ngôn ngữ tự nhiên vì chúng dễ hiểu.",
        "Tất cả các phương án còn lại đều chưa hoàn toàn đúng.",
        "Ngôn ngữ toán học vì chúng luôn đúng."
      ]
    },
    {
      "id": "quiz-04.2-10",
      "chapter": 4,
      "stem": "Which of the following about software requirement specification (SRS) is WRONG?",
      "options": [
        "It is the official statement of what is required of the system developers.",
        "It should include both a definition of user requirements and a specification of the system requirements.",
        "It is also a design document.",
        "It should set of WHAT the system should do rather than HOW it should do it."
      ],
      "answer": 2,
      "explanation": "SRS nêu hệ thống cần làm gì và phải đáp ứng những ràng buộc nào. Tài liệu thiết kế giải thích cách xây dựng hệ thống để đáp ứng các yêu cầu ấy.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-08.pdf",
        "page": 5,
        "label": "Quiz 04.2 · Phân tích ca sử dụng và đặc tả",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Nhận định nào sai về tài liệu đặc tả yêu cầu phần mềm (SRS)?",
      "optionsVi": [
        "Là phát biểu chính thức về những gì được yêu cầu đối với người phát triển hệ thống.",
        "Nên gồm định nghĩa user requirements và đặc tả system requirements.",
        "Cũng là một tài liệu thiết kế.",
        "Nên nêu hệ thống cần làm gì thay vì nêu cách hệ thống thực hiện."
      ]
    },
    {
      "id": "quiz-05.1-1",
      "chapter": 5,
      "stem": "Which of the following about UML diagram is NOT correct?",
      "options": [
        "A sequence diagram may show the sequence of interactions of a use-case",
        "A sequence diagram can be used to detail a use-case.",
        "A sequence diagram may show the interactions between internal components.",
        "A use-case diagram the interactions between system components."
      ],
      "answer": 3,
      "explanation": "Sơ đồ ca sử dụng mô tả mục tiêu của các tác nhân bên ngoài. Để xem các thành phần bên trong trao đổi thông điệp như thế nào, hãy dùng sơ đồ tuần tự hoặc sơ đồ giao tiếp.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-09.pdf",
        "page": 1,
        "label": "Quiz 05.1 · Mô hình ngữ cảnh và tương tác",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Phát biểu nào không đúng về các sơ đồ UML?",
      "optionsVi": [
        "Sơ đồ tuần tự có thể thể hiện thứ tự tương tác của một use case.",
        "Sơ đồ tuần tự có thể dùng để mô tả chi tiết một use case.",
        "Sơ đồ tuần tự có thể thể hiện tương tác giữa các thành phần nội bộ.",
        "Sơ đồ ca sử dụng thể hiện tương tác giữa các thành phần hệ thống."
      ]
    },
    {
      "id": "quiz-05.1-2",
      "chapter": 5,
      "stem": "Which of the following UML diagrams can be used in interaction perspective?",
      "options": [
        "All of the other answers are correct.",
        "Collaboration/Communication.",
        "Use-case.",
        "Sequence."
      ],
      "answer": 0,
      "explanation": "Sơ đồ ca sử dụng cho biết ai tương tác với hệ thống và để làm gì. Sơ đồ tuần tự cho biết thứ tự thông điệp. Sơ đồ giao tiếp nhấn mạnh các liên kết giữa những bên tham gia.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-09.pdf",
        "page": 2,
        "label": "Quiz 05.1 · Mô hình ngữ cảnh và tương tác",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Các sơ đồ UML nào dùng cho góc nhìn tương tác?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Sơ đồ cộng tác/giao tiếp, Collaboration/Communication.",
        "Sơ đồ trường hợp sử dụng, Use-case.",
        "Sơ đồ tuần tự, Sequence."
      ]
    },
    {
      "id": "quiz-05.1-3",
      "chapter": 5,
      "stem": "Which of the following UML diagrams defines the set of components and their relationship (interaction)?",
      "options": [
        "Activity.",
        "Collaboration/Communication.",
        "State.",
        "Use-case."
      ],
      "answer": 1,
      "explanation": "Sơ đồ giao tiếp (communication diagram), còn gọi là sơ đồ cộng tác, thể hiện các đối tượng, đường liên kết và thông điệp truyền qua từng đường.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-09.pdf",
        "page": 2,
        "label": "Quiz 05.1 · Mô hình ngữ cảnh và tương tác",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Sơ đồ UML nào cho thấy các bên tham gia và liên kết mà họ dùng để trao đổi thông điệp?",
      "optionsVi": [
        "Sơ đồ hoạt động, Activity.",
        "Sơ đồ cộng tác/giao tiếp, Collaboration/Communication.",
        "Sơ đồ trạng thái, State.",
        "Sơ đồ trường hợp sử dụng, Use-case."
      ]
    },
    {
      "id": "quiz-05.1-4",
      "chapter": 5,
      "stem": "An interaction model ________ .",
      "options": [
        "All of the other answers are correct.",
        "Models component-to-component interaction.",
        "Models system-to-system interaction.",
        "Models user-to-system interaction."
      ],
      "answer": 0,
      "explanation": "Có thể xét cách người dùng làm việc với hệ thống, cách các hệ thống trao đổi với nhau hoặc cách các thành phần bên trong phối hợp.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-09.pdf",
        "page": 2,
        "label": "Quiz 05.1 · Mô hình ngữ cảnh và tương tác",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Mô hình tương tác có thể mô tả những loại tương tác nào?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Mô hình hóa tương tác giữa thành phần với thành phần.",
        "Mô hình hóa tương tác giữa hệ thống với hệ thống.",
        "Mô hình hóa tương tác giữa người dùng với hệ thống."
      ]
    },
    {
      "id": "quiz-05.1-5",
      "chapter": 5,
      "stem": "Which of the following about perspective is correct?",
      "options": [
        "Interaction perspective is to model the interactions between a system and its environment, or between the components of a system.",
        "Structural perspective is to model the organization of a system or the structure of the data that is processed by the system..",
        "All of the other answers are correct.",
        "External perspective is to model the context or environment of the system."
      ],
      "answer": 2,
      "explanation": "Góc nhìn bên ngoài cho biết bối cảnh. Góc nhìn tương tác cho biết các bên trao đổi ra sao. Góc nhìn cấu trúc cho biết các phần được tổ chức thế nào. Góc nhìn hành vi bổ sung cách hệ thống phản ứng với sự kiện.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-09.pdf",
        "page": 3,
        "label": "Quiz 05.1 · Mô hình ngữ cảnh và tương tác",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Nhận định nào đúng về các góc nhìn hệ thống?",
      "optionsVi": [
        "Góc nhìn tương tác mô hình hóa tương tác giữa hệ thống và môi trường, hoặc giữa các thành phần của hệ thống.",
        "Góc nhìn cấu trúc mô hình hóa tổ chức của hệ thống hoặc cấu trúc dữ liệu mà hệ thống xử lý.",
        "Tất cả các phương án khác đều đúng.",
        "Góc nhìn bên ngoài mô hình hóa bối cảnh hoặc môi trường của hệ thống."
      ]
    },
    {
      "id": "quiz-05.1-6",
      "chapter": 5,
      "stem": "Choose the best answer about system modeling.",
      "options": [
        "All of the other answers are correct.",
        "System modeling is the process of developing abstract models of a system, with each model presenting a different view or perspective of that system.",
        "System modeling helps the analyst to understand the functionality of the system and models are used to communicate with customers.",
        "System modeling has now come to mean representing a system using some kind of graphical notation, which is now almost always based on notations in the Unified Modeling Language (UML)."
      ],
      "answer": 0,
      "explanation": "Mỗi mô hình lược bớt chi tiết để làm rõ một khía cạnh của hệ thống. Sơ đồ UML giúp nhóm phát triển và khách hàng cùng hình dung khía cạnh đó.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-09.pdf",
        "page": 3,
        "label": "Quiz 05.1 · Mô hình ngữ cảnh và tương tác",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Nhận định nào đúng nhất về mô hình hóa hệ thống?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Mô hình hóa hệ thống là quá trình phát triển các mô hình trừu tượng, mỗi mô hình thể hiện một góc nhìn khác nhau về hệ thống.",
        "Mô hình hóa giúp người phân tích hiểu chức năng hệ thống, và mô hình được dùng để giao tiếp với khách hàng.",
        "Mô hình hóa hệ thống hiện được hiểu là biểu diễn hệ thống bằng một dạng ký pháp đồ họa, gần như luôn dựa trên Unified Modeling Language, UML."
      ]
    },
    {
      "id": "quiz-05.1-7",
      "chapter": 5,
      "stem": "A sequence diagrams DO NOT consist of _________ .",
      "options": [
        "Actor",
        "Component",
        "Class / Object",
        "State"
      ],
      "answer": 3,
      "explanation": "Sơ đồ tuần tự tập trung vào các bên tham gia, đường sống và thông điệp. Trạng thái là nội dung chính của sơ đồ trạng thái. UML vẫn cho phép ghi thêm ràng buộc trạng thái trên đường sống khi cần.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-09.pdf",
        "page": 3,
        "label": "Quiz 05.1 · Mô hình ngữ cảnh và tương tác",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Theo bài giảng, mục nào không phải thành phần cơ bản của sơ đồ tuần tự?",
      "optionsVi": [
        "Tác nhân, Actor.",
        "Thành phần, Component.",
        "Lớp/đối tượng, Class/Object.",
        "Trạng thái, State."
      ]
    },
    {
      "id": "quiz-05.1-8",
      "chapter": 5,
      "stem": "A use-case diagram DO NOT consist of _________ .",
      "options": [
        "Class",
        "Actor",
        "&lt;&lt;include&gt;&gt; arrow",
        "&lt;&lt;extend&gt;&gt; arrow"
      ],
      "answer": 0,
      "explanation": "Sơ đồ ca sử dụng gồm tác nhân, ca sử dụng và các quan hệ như include hay extend. Lớp là thành phần của sơ đồ lớp.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-09.pdf",
        "page": 4,
        "label": "Quiz 05.1 · Mô hình ngữ cảnh và tương tác",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Mục nào không phải thành phần cơ bản của sơ đồ ca sử dụng?",
      "optionsVi": [
        "Lớp, Class.",
        "Tác nhân, Actor.",
        "Mũi tên <<include>>.",
        "Mũi tên <<extend>>."
      ]
    },
    {
      "id": "quiz-05.1-9",
      "chapter": 5,
      "stem": "One of the purpose of systems modeling is for ________ .",
      "options": [
        "Debugging",
        "Communication between software engineers.",
        "Decorating documents in software development.",
        "None of the other answers is correct."
      ],
      "answer": 1,
      "explanation": "Mô hình giúp kỹ sư trao đổi cấu trúc, hành vi và giả định theo cách trực quan. Mục đích là hiểu và thống nhất hệ thống, không phải chỉ trang trí tài liệu.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-09.pdf",
        "page": 4,
        "label": "Quiz 05.1 · Mô hình ngữ cảnh và tương tác",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Mô hình hóa hệ thống giúp ích gì cho nhóm phát triển?",
      "optionsVi": [
        "Gỡ lỗi.",
        "Giao tiếp giữa các kỹ sư phần mềm.",
        "Trang trí tài liệu trong phát triển phần mềm.",
        "Các phương án khác đều sai."
      ]
    },
    {
      "id": "quiz-05.1-10",
      "chapter": 5,
      "stem": "A context model ________ .",
      "options": [
        "provides the structural perspective of the system.",
        "All of the other answers are correct.",
        "describes the system boundary to define what is inside and what is outside the system.",
        "is a process perspective, i.e. to show how the system interacts with the other systems."
      ],
      "answer": 2,
      "explanation": "Mô hình ngữ cảnh làm rõ ranh giới, phần trong và ngoài hệ thống cùng các hệ thống liên quan. Muốn thấy trình tự sử dụng trong quy trình nghiệp vụ cần mô hình quy trình hoặc tương tác bổ sung.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-09.pdf",
        "page": 4,
        "label": "Quiz 05.1 · Mô hình ngữ cảnh và tương tác",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Mô hình ngữ cảnh (context model) mô tả điều gì?",
      "optionsVi": [
        "Cung cấp góc nhìn cấu trúc của hệ thống.",
        "Tất cả các phương án khác đều đúng.",
        "Mô tả ranh giới để xác định những gì nằm trong và ngoài hệ thống.",
        "Là góc nhìn quy trình, tức thể hiện cách hệ thống tương tác với các hệ thống khác."
      ]
    },
    {
      "id": "quiz-05.2-1",
      "chapter": 5,
      "stem": "Choose the best answer about sequence diagram in Fig5.1.1.3.",
      "options": [
        "A -- method1 --▶ B -- method2 --▶ C means the operation \"method1\" is ended before starting \"method2\".",
        "A -- method1 --▶ B -- method2 --▶ C means the operation \"method1\" is ended after completing \"method2\".",
        "A -- method1 --▶ B -- method2 --▶ C means the operation \"method1\" is started after ending \"method2\".",
        "All of the other answers are correct."
      ],
      "answer": 1,
      "explanation": "Đây là hai lời gọi đồng bộ lồng nhau. B phải đợi C xử lý xong method2 mới có thể kết thúc method1.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-10.pdf",
        "page": 2,
        "label": "Quiz 05.2 · Đọc sơ đồ ca sử dụng và sơ đồ tuần tự",
        "question": 1
      },
      "ocr": false,
      "image": "assets/figures/quiz05.2-002.png",
      "stemVi": "Xem hình 5.1.1.3. A gọi method1 của B, sau đó B gọi method2 của C. Nhận định nào đúng?",
      "optionsVi": [
        "A -- method1 --> B -- method2 --> C nghĩa là method1 kết thúc trước khi method2 bắt đầu.",
        "A -- method1 --> B -- method2 --> C nghĩa là method1 kết thúc sau khi method2 hoàn tất.",
        "A -- method1 --> B -- method2 --> C nghĩa là method1 bắt đầu sau khi method2 kết thúc.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-05.2-2",
      "chapter": 5,
      "stem": "Choose the best answer about sequence diagram in Fig5.1.1.2.",
      "options": [
        "A -- method1 --▶ B means component A performs its operation \"method1\" and then sends the result to component.",
        "All of the other answers are correct.",
        "A -- method1 --▶ B means component A sends its operation \"method1\" to B and then B execute that operation.",
        "A -- method1 --▶ B means component A asks component B to perform its operation \"method1\"."
      ],
      "answer": 3,
      "explanation": "A yêu cầu B thực hiện phương thức method1 mà B cung cấp. Mũi tên lời gọi không có nghĩa A gửi mã phương thức của chính mình sang B, cũng không phải mặc định là trả kết quả.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-10.pdf",
        "page": 3,
        "label": "Quiz 05.2 · Đọc sơ đồ ca sử dụng và sơ đồ tuần tự",
        "question": 2
      },
      "ocr": false,
      "image": "assets/figures/quiz05.2-002.png",
      "stemVi": "Đọc hình 5.1.1.2. Mũi tên A → B mang tên method1 có ý nghĩa gì?",
      "optionsVi": [
        "A -- method1 --> B nghĩa là thành phần A thực hiện thao tác method1 của mình rồi gửi kết quả đến thành phần kia.",
        "Tất cả các phương án khác đều đúng.",
        "A -- method1 --> B nghĩa là A gửi thao tác method1 của mình sang B, sau đó B thực thi thao tác đó.",
        "A -- method1 --> B nghĩa là A yêu cầu B thực hiện thao tác method1 của B."
      ]
    },
    {
      "id": "quiz-05.2-3",
      "chapter": 5,
      "stem": "Choose the best answer about the use-case \"extend relationship\".",
      "options": [
        "A -- <<extend>> --> B means start in B, may perform A and in that case end at A.",
        "A -- <<extend>> --> B means start in A, may perform B and in that case end at B.",
        "All of the other answers are correct.",
        "A -- <<extend>> --> B means start in A, must perform B, and always end at A."
      ],
      "answer": 0,
      "explanation": "B là ca sử dụng cơ sở. Khi đang thực hiện B, hệ thống có thể thực hiện thêm A nếu thỏa điều kiện. Cụm “kết thúc ở A” trong đáp án chỉ là cách diễn đạt của đề, không phải quy tắc chung của UML.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-10.pdf",
        "page": 4,
        "label": "Quiz 05.2 · Đọc sơ đồ ca sử dụng và sơ đồ tuần tự",
        "question": 3
      },
      "ocr": false,
      "note": "Đáp án gốc mô tả extend đơn giản hóa. Extension bổ sung hành vi có điều kiện tại extension point và thường quay lại luồng của use case cơ sở.",
      "stemVi": "Nên hiểu quan hệ A «extend» B như thế nào?",
      "optionsVi": [
        "A -- <<extend>> --> B nghĩa là bắt đầu ở B, có thể thực hiện A và khi đó kết thúc ở A.",
        "A -- <<extend>> --> B nghĩa là bắt đầu ở A, có thể thực hiện B và khi đó kết thúc ở B.",
        "Tất cả các phương án khác đều đúng.",
        "A -- <<extend>> --> B nghĩa là bắt đầu ở A, bắt buộc thực hiện B và luôn kết thúc ở A."
      ]
    },
    {
      "id": "quiz-05.2-4",
      "chapter": 5,
      "stem": "Choose the best answer about the use-case \"include relationship\".",
      "options": [
        "All of the other answers are correct.",
        "A -- <<include>> --> means start in A, do nothing with B, and of course end at A.",
        "A -- <<include>> --> means start in B, must perform A, and then end at B.",
        "A -- <<include>> --> B means start in A, must perform B, and then end at A."
      ],
      "answer": 3,
      "explanation": "Khi thực hiện A đến điểm gọi B, hệ thống phải thực hiện B rồi tiếp tục A. Mũi tên hướng từ A đến phần hành vi được dùng lại là B.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-10.pdf",
        "page": 4,
        "label": "Quiz 05.2 · Đọc sơ đồ ca sử dụng và sơ đồ tuần tự",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Nên hiểu quan hệ A «include» B như thế nào?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "A -- <<include>> --> B nghĩa là bắt đầu ở A, không làm gì với B và kết thúc ở A.",
        "A -- <<include>> --> B nghĩa là bắt đầu ở B, bắt buộc thực hiện A rồi kết thúc ở B.",
        "A -- <<include>> --> B nghĩa là bắt đầu ở A, bắt buộc thực hiện B rồi kết thúc ở A."
      ]
    },
    {
      "id": "quiz-05.2-5",
      "chapter": 5,
      "stem": "Choose the best answer about sequence diagram in Fig5.1.1.6.",
      "options": [
        "All of the other answers are correct.",
        "A -- method1 --▶ B -- method4 --▶ B means A calls the operation \"method1\" and then calls another operation \"method4\".",
        "A -- method1 --▶ B -- method4 --▶ B means in performing its operation \"method1\", B calls its another operation \"method4\".",
        "A -- method1 --▶ B -- method4 --▶ B means \"method4\" is a sub-function of \"method1\"."
      ],
      "answer": 2,
      "explanation": "Trong lúc thực hiện method1, B gọi method4 của chính mình. Đây là một lời tự gọi (self-call). Hai phương thức vẫn có thể được định nghĩa riêng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-10.pdf",
        "page": 5,
        "label": "Quiz 05.2 · Đọc sơ đồ ca sử dụng và sơ đồ tuần tự",
        "question": 5
      },
      "ocr": false,
      "image": "assets/figures/quiz05.2-002.png",
      "stemVi": "Đọc hình 5.1.1.6. Trong khi xử lý method1, B có lời gọi method4 quay về chính B. Điều này nghĩa là gì?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "A -- method1 --> B -- method4 --> B nghĩa là A gọi method1 rồi gọi thao tác khác là method4.",
        "A -- method1 --> B -- method4 --> B nghĩa là khi thực hiện method1, B gọi thao tác khác của chính mình là method4.",
        "A -- method1 --> B -- method4 --> B nghĩa là method4 là một hàm con của method1."
      ]
    },
    {
      "id": "quiz-05.2-6",
      "chapter": 5,
      "stem": "Choose the best answer about sequence diagram in Fig5.1.1.4.",
      "options": [
        "B -- method2 --▶ C -- method3 --▶ B means the operation \"method2\" is executing in C then C sends the information \"method3\" to B.",
        "All of the other answers are correct.",
        "B -- method2 --▶ C -- method3 --▶ B means the operation \"method2\" is executing in C then C calls the operation \"method3\" in B.",
        "B -- method2 --▶ C -- method3 --▶ B means the operation \"method2\" is executing in C then C stops and returns the information \"method3\" to B."
      ],
      "answer": 2,
      "explanation": "Trong lúc xử lý method2, C yêu cầu B thực hiện method3. Mũi tên từ C về B biểu thị một lời gọi mới. Hãy phân biệt với mũi tên trả kết quả của method2.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-10.pdf",
        "page": 6,
        "label": "Quiz 05.2 · Đọc sơ đồ ca sử dụng và sơ đồ tuần tự",
        "question": 6
      },
      "ocr": false,
      "image": "assets/figures/quiz05.2-002.png",
      "stemVi": "Đọc hình 5.1.1.4. B gọi C.method2 rồi C gọi B.method3. Phát biểu nào đúng?",
      "optionsVi": [
        "B -- method2 --> C -- method3 --> B nghĩa là method2 đang thực thi ở C, sau đó C gửi thông tin method3 đến B.",
        "Tất cả các phương án khác đều đúng.",
        "B -- method2 --> C -- method3 --> B nghĩa là method2 đang thực thi ở C, sau đó C gọi thao tác method3 ở B.",
        "B -- method2 --> C -- method3 --> B nghĩa là method2 đang thực thi ở C, sau đó C dừng và trả thông tin method3 về B."
      ]
    },
    {
      "id": "quiz-05.2-7",
      "chapter": 5,
      "stem": "Which are good use-case names?",
      "options": [
        "Make report; Analysis system performance; Login.",
        "Add new record; Search a book; Report generating.",
        "Turn light on/off; Checking the lighting system.",
        "All of the other answers are not correct when some of the phrase are not \"verb phrase\" as required for a use-case name."
      ],
      "answer": 3,
      "explanation": "Mỗi nhóm đều có ít nhất một tên chưa diễn đạt hành động. Hãy đặt tên ca sử dụng bằng cụm động từ, chẳng hạn “Tạo báo cáo” hoặc “Tìm sách”.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-10.pdf",
        "page": 7,
        "label": "Quiz 05.2 · Đọc sơ đồ ca sử dụng và sơ đồ tuần tự",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Những tên use case nào trong các nhóm đề xuất là phù hợp?",
      "optionsVi": [
        "Make report; Analysis system performance; Login. Tương ứng với lập báo cáo, phân tích hiệu năng hệ thống và đăng nhập.",
        "Add new record; Search a book; Report generating. Tương ứng với thêm bản ghi, tìm sách và tạo báo cáo.",
        "Turn light on/off; Checking the lighting system. Tương ứng với bật/tắt đèn và kiểm tra hệ thống chiếu sáng.",
        "Tất cả các nhóm tên còn lại đều chưa đúng vì có cụm từ không phải cụm động từ như yêu cầu đối với tên use case."
      ]
    },
    {
      "id": "quiz-05.2-8",
      "chapter": 5,
      "stem": "Who/What triggers a sequence of actions/messages of a sequence diagram?",
      "options": [
        "All of the other answers are correct.",
        "An internal component itself",
        "A use-case.",
        "An actor or other system (or a message/action from the outside)."
      ],
      "answer": 3,
      "explanation": "Một tác nhân hoặc một thông điệp từ bên ngoài có thể bắt đầu chuỗi tương tác. Ca sử dụng chỉ mô tả tương tác. Trong tình huống khác, bộ định thời cũng có thể khởi động công việc.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-10.pdf",
        "page": 7,
        "label": "Quiz 05.2 · Đọc sơ đồ ca sử dụng và sơ đồ tuần tự",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Trong các sơ đồ tuần tự của bài này, điều gì có thể khởi đầu chuỗi tương tác?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Bản thân một thành phần bên trong.",
        "Một use case.",
        "Một actor hoặc hệ thống khác, hay thông điệp/hành động từ bên ngoài."
      ]
    },
    {
      "id": "quiz-05.2-9",
      "chapter": 5,
      "stem": "Choose the best answer about sequence diagram in Fig5.1.1.5.",
      "options": [
        "All of the other answers are correct.",
        "A -- method1 --▶ B --ret1--> A means the operation \"method1\" is executing in B and in completing returns the information \"ret1\" back to A.",
        "A -- method1 --▶ B --ret1--> A means the operation \"method1\" is executing in B then B calls the operation \"ret1\" in A.",
        "A -- method1 --▶ B --ret1--> A means the operation \"method1\" is executing in B then sends the information \"ret1\" to A and then continue."
      ],
      "answer": 1,
      "explanation": "B thực thi method1 và khi hoàn tất trả thông tin ret1 cho A. Cần đọc đúng kiểu mũi tên trả về để phân biệt với một lời gọi phương thức mới có tên ret1.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-10.pdf",
        "page": 8,
        "label": "Quiz 05.2 · Đọc sơ đồ ca sử dụng và sơ đồ tuần tự",
        "question": 9
      },
      "ocr": false,
      "image": "assets/figures/quiz05.2-002.png",
      "stemVi": "Đọc hình 5.1.1.5. A gọi B.method1 rồi nhận ret1. Ý nghĩa phù hợp là gì?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "A -- method1 --> B --ret1--> A nghĩa là method1 thực thi ở B và khi hoàn tất trả thông tin ret1 về A.",
        "A -- method1 --> B --ret1--> A nghĩa là method1 thực thi ở B, sau đó B gọi thao tác ret1 ở A.",
        "A -- method1 --> B --ret1--> A nghĩa là method1 thực thi ở B, sau đó gửi thông tin ret1 đến A rồi tiếp tục thực thi."
      ]
    },
    {
      "id": "quiz-05.2-10",
      "chapter": 5,
      "stem": "Which of the following about actor generation in Fig5.1.1.1 is correct?",
      "options": [
        "Student ----▷ Person means Person cannot interact with use-cases of Student (Enroll courses), except those are directly associated with Person (non in this case).",
        "Student ----▷ Person means Student can interact with its own use-cases (Enroll courses).",
        "Student ----▷ Person means Student can interact with all use-cases that are associated with Person (Manage profile).",
        "All of the other answers are correct."
      ],
      "answer": 3,
      "explanation": "Student là một trường hợp cụ thể của Person nên có thể dùng cả Manage profile và Enroll courses. Person không tự động có quyền tham gia những ca sử dụng chỉ dành cho Student.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-10.pdf",
        "page": 9,
        "label": "Quiz 05.2 · Đọc sơ đồ ca sử dụng và sơ đồ tuần tự",
        "question": 10
      },
      "ocr": false,
      "image": "assets/figures/quiz05.2-007.png",
      "stemVi": "Đọc hình 5.1.1.1. Student là actor chuyên biệt của Person. Phát biểu nào đúng?",
      "optionsVi": [
        "Student ----▷ Person nghĩa là Person không thể tương tác với use case của Student là Enroll courses, trừ các use case được liên kết trực tiếp với Person, ở đây không có.",
        "Student ----▷ Person nghĩa là Student có thể tương tác với use case riêng của mình là Enroll courses.",
        "Student ----▷ Person nghĩa là Student có thể tương tác với mọi use case liên kết với Person, ở đây là Manage profile.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-06.1-1",
      "chapter": 5,
      "stem": "UML language _________ .",
      "options": [
        "Cannot be used in systems modeling.",
        "Can be used directly in programming as an object-oriented programming language.",
        "Cannot be used in modeling states/state-chart of a system or components.",
        "Supports object-oriented software development."
      ],
      "answer": 3,
      "explanation": "UML là ngôn ngữ mô hình hóa hỗ trợ phát triển hướng đối tượng. Các sơ đồ UML giúp diễn tả cấu trúc của hệ thống, trạng thái của đối tượng và cách các đối tượng tương tác.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-11.pdf",
        "page": 1,
        "label": "Quiz 06.1 · Mô hình cấu trúc và hành vi",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Ngôn ngữ UML có đặc điểm nào sau đây?",
      "optionsVi": [
        "Không thể dùng để mô hình hóa hệ thống.",
        "Có thể dùng trực tiếp để lập trình như một ngôn ngữ lập trình hướng đối tượng.",
        "Không thể dùng để mô hình hóa trạng thái/state-chart của hệ thống hoặc thành phần.",
        "Hỗ trợ phát triển phần mềm hướng đối tượng."
      ]
    },
    {
      "id": "quiz-06.1-2",
      "chapter": 5,
      "stem": "Which of the following diagrams represents structural perspective?",
      "options": [
        "Class.",
        "Collaboration/Communication.",
        "Activity.",
        "All the other answers are correct."
      ],
      "answer": 0,
      "explanation": "Sơ đồ lớp mô tả các lớp và quan hệ giữa chúng. Sơ đồ hoạt động tập trung vào hành vi, còn sơ đồ giao tiếp tập trung vào tương tác.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-11.pdf",
        "page": 2,
        "label": "Quiz 06.1 · Mô hình cấu trúc và hành vi",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Sơ đồ nào biểu diễn góc nhìn cấu trúc?",
      "optionsVi": [
        "Sơ đồ lớp, Class.",
        "Sơ đồ cộng tác/giao tiếp, Collaboration/Communication.",
        "Sơ đồ hoạt động, Activity.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-06.1-3",
      "chapter": 5,
      "stem": "Structural models ________ .",
      "options": [
        "Can be a package diagram",
        "All the other answers are correct.",
        "Can be a class diagram.",
        "Display the organization of a system in terms of the components that make up that system and their relationships."
      ],
      "answer": 1,
      "explanation": "Sơ đồ lớp mô tả các lớp và quan hệ giữa chúng. Sơ đồ gói cho thấy các thành phần được nhóm lại thế nào. Cả hai đều thể hiện cấu trúc hệ thống.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-11.pdf",
        "page": 2,
        "label": "Quiz 06.1 · Mô hình cấu trúc và hành vi",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Mô hình cấu trúc mô tả nội dung gì và có thể dùng những sơ đồ nào?",
      "optionsVi": [
        "Có thể là package diagram.",
        "Tất cả các phương án khác đều đúng.",
        "Có thể là class diagram.",
        "Thể hiện tổ chức hệ thống qua các thành phần cấu tạo nên hệ thống và quan hệ giữa chúng."
      ]
    },
    {
      "id": "quiz-06.1-4",
      "chapter": 5,
      "stem": "State-chart diagrams __________ .",
      "options": [
        "Consists of only simple states (simple state consists of no other states).",
        "All the other answers are correct.",
        "Models interaction models.",
        "Show system states and the transitions from one state to another state,"
      ],
      "answer": 3,
      "explanation": "Sơ đồ cho biết hệ thống có những trạng thái nào và khi nào chuyển từ trạng thái này sang trạng thái khác. Một trạng thái phức hợp có thể chứa nhiều trạng thái con.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-11.pdf",
        "page": 2,
        "label": "Quiz 06.1 · Mô hình cấu trúc và hành vi",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Sơ đồ trạng thái (state-chart diagram) thể hiện điều gì?",
      "optionsVi": [
        "Chỉ gồm trạng thái đơn, tức trạng thái không chứa trạng thái khác.",
        "Tất cả các phương án khác đều đúng.",
        "Mô hình hóa các mô hình tương tác.",
        "Thể hiện trạng thái hệ thống và chuyển tiếp từ trạng thái này sang trạng thái khác."
      ]
    },
    {
      "id": "quiz-06.1-5",
      "chapter": 5,
      "stem": "Behavioral models __________ .",
      "options": [
        "Can be represented using state-chart diagrams",
        "All the other answers are correct.",
        "Show what happens or what is supposed to happen when a system responds to a stimulus from its environment.",
        "Models dynamic behavior of a system as it is executing."
      ],
      "answer": 1,
      "explanation": "Mô hình hành vi mô tả cách hệ thống phản ứng khi có sự kiện. Ví dụ, sơ đồ trạng thái cho thấy tài khoản chuyển từ đang hoạt động sang tạm khóa khi nào.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-11.pdf",
        "page": 3,
        "label": "Quiz 06.1 · Mô hình cấu trúc và hành vi",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Mô hình hành vi (behavioral model) có đặc điểm gì?",
      "optionsVi": [
        "Có thể biểu diễn bằng state-chart diagram.",
        "Tất cả các phương án khác đều đúng.",
        "Thể hiện điều xảy ra hoặc được kỳ vọng xảy ra khi hệ thống đáp ứng kích thích từ môi trường.",
        "Mô hình hóa hành vi động của hệ thống khi đang thực thi."
      ]
    },
    {
      "id": "quiz-06.1-6",
      "chapter": 5,
      "stem": "Which of the following IS NOT correct in a generalization relationship?",
      "options": [
        "The parent class can perform a method that is only defined in the child class.",
        "A child class inherits all properties of the parent class.",
        "A method in the parent class can be, in general, re-defined in a child class.",
        "All child classes of the same parent class may have the same set of methods"
      ],
      "answer": 0,
      "explanation": "Lớp con có thể kế thừa phương thức từ lớp cha. Chiều ngược lại không đúng. Nếu chỉ lớp con khai báo một phương thức, lớp cha không tự có phương thức đó.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-11.pdf",
        "page": 3,
        "label": "Quiz 06.1 · Mô hình cấu trúc và hành vi",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Nhận định nào sai về quan hệ khái quát hóa (generalization)?",
      "optionsVi": [
        "Lớp cha có thể thực hiện phương thức chỉ được định nghĩa trong lớp con.",
        "Lớp con kế thừa mọi đặc tính của lớp cha.",
        "Nói chung, phương thức của lớp cha có thể được định nghĩa lại trong lớp con.",
        "Các lớp con có cùng lớp cha có thể có cùng tập phương thức."
      ]
    },
    {
      "id": "quiz-06.1-7",
      "chapter": 5,
      "stem": "Which of the following relationship can not be in a class diagram?",
      "options": [
        "Generalization",
        "Order",
        "Association",
        "Aggregation"
      ],
      "answer": 1,
      "explanation": "Khái quát hóa (generalization), liên kết (association) và kết tập (aggregation) đều là quan hệ giữa các lớp. Order chỉ thứ tự trong ngữ cảnh này.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-11.pdf",
        "page": 3,
        "label": "Quiz 06.1 · Mô hình cấu trúc và hành vi",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Tên nào sau đây không chỉ một loại quan hệ giữa các lớp trong UML?",
      "optionsVi": [
        "Khái quát hóa/kế thừa, Generalization.",
        "Thứ tự, Order.",
        "Liên kết, Association.",
        "Kết tập, Aggregation."
      ]
    },
    {
      "id": "quiz-06.1-8",
      "chapter": 5,
      "stem": "Class diagrams ________ .",
      "options": [
        "Consist of classes, each defines a component of the system.",
        "All the other answers are correct.",
        "Represent the structural perspective.",
        "Show the relationship between classes."
      ],
      "answer": 1,
      "explanation": "Sơ đồ lớp cho thấy các lớp và mối quan hệ giữa chúng. Từ “component” trong đề chỉ một phần cấu thành của hệ thống, không nhất thiết là phần tử Component trong UML.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-11.pdf",
        "page": 4,
        "label": "Quiz 06.1 · Mô hình cấu trúc và hành vi",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Sơ đồ lớp (class diagram) thể hiện những gì?",
      "optionsVi": [
        "Gồm các lớp, mỗi lớp định nghĩa một thành phần của hệ thống.",
        "Tất cả các phương án khác đều đúng.",
        "Biểu diễn góc nhìn cấu trúc.",
        "Thể hiện quan hệ giữa các lớp."
      ]
    },
    {
      "id": "quiz-06.1-9",
      "chapter": 5,
      "stem": "Which of the following about activity diagram is NOT correct?",
      "options": [
        "Can represent decision and concurrency.",
        "A special state-chart diagram to show the flows of activity in the system.",
        "Consists of activities and transitions between activities.",
        "Cannot show the responsibilities of actors/systems using swimming lane."
      ],
      "answer": 3,
      "explanation": "Mỗi làn (swimlane) nhóm các hoạt động do một vai trò hoặc thành phần phụ trách. Nhìn vào làn chứa hoạt động, ta biết ai chịu trách nhiệm thực hiện.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-11.pdf",
        "page": 4,
        "label": "Quiz 06.1 · Mô hình cấu trúc và hành vi",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Nhận định nào sai về sơ đồ hoạt động (activity diagram)?",
      "optionsVi": [
        "Có thể biểu diễn quyết định và xử lý đồng thời.",
        "Là một dạng state-chart đặc biệt để thể hiện luồng hoạt động trong hệ thống.",
        "Gồm các hoạt động và chuyển tiếp giữa hoạt động.",
        "Không thể thể hiện trách nhiệm của actor hoặc hệ thống bằng swimlane."
      ]
    },
    {
      "id": "quiz-06.1-10",
      "chapter": 5,
      "stem": "Which of the following diagrams represents behavioral perspective?",
      "options": [
        "Collaboration/Communication.",
        "Sequence.",
        "State-chart.",
        "Use-case."
      ],
      "answer": 2,
      "explanation": "Sơ đồ trạng thái thể hiện cách hệ thống phản ứng với sự kiện. Trong bài này, sơ đồ ca sử dụng, tuần tự và giao tiếp được xếp vào nhóm mô tả tương tác.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-11.pdf",
        "page": 4,
        "label": "Quiz 06.1 · Mô hình cấu trúc và hành vi",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Theo cách phân loại của bài giảng, sơ đồ nào thể hiện góc nhìn hành vi?",
      "optionsVi": [
        "Sơ đồ cộng tác/giao tiếp, Collaboration/Communication.",
        "Sơ đồ tuần tự, Sequence.",
        "Sơ đồ trạng thái, State-chart.",
        "Sơ đồ trường hợp sử dụng, Use-case."
      ]
    },
    {
      "id": "quiz-06.2-1",
      "chapter": 5,
      "stem": "Which of the following is correct about the activity diagram in Fig5.2.2.6 (https://www.uml-diagrams.org/shopping-process-order-uml-activity- diagram-example.html?context=activity-examples)?",
      "options": [
        "Activities \"Send Invoice\" and \"Ship Order\" are performed in parallel.",
        "The activity \"Close Order\" can only be performed after all activities \"Accept Payment\" and \"Ship Order\" are completed.",
        "All the other answers are correct.",
        "\"Receive Order\", \"Fill Order\" are activities."
      ],
      "answer": 2,
      "explanation": "Thanh tách (fork) cho phép gửi hóa đơn và giao hàng song song. Thanh đồng bộ (join) chờ cả hai việc nhận thanh toán và giao hàng hoàn tất. Receive Order và Fill Order đều là các hoạt động trong quy trình.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-12.pdf",
        "page": 2,
        "label": "Quiz 06.2 · Đọc sơ đồ lớp, hoạt động và trạng thái",
        "question": 1
      },
      "ocr": false,
      "image": "assets/figures/quiz06.2-002.png",
      "stemVi": "Xem sơ đồ hoạt động ở hình 5.2.2.6. Những phát biểu nào đúng về quy trình xử lý đơn hàng?",
      "optionsVi": [
        "Các hoạt động Send Invoice (gửi hóa đơn) và Ship Order (giao hàng) được thực hiện song song.",
        "Hoạt động Close Order (đóng đơn) chỉ có thể được thực hiện sau khi cả Accept Payment (nhận thanh toán) và Ship Order (giao hàng) đều hoàn tất.",
        "Tất cả các phương án khác đều đúng.",
        "Receive Order (nhận đơn) và Fill Order (chuẩn bị đơn) là các hoạt động."
      ]
    },
    {
      "id": "quiz-06.2-2",
      "chapter": 5,
      "stem": "Which of the following is INCORRECT about the activity diagram in Fig5.2.2.7 (https://www.uml-diagrams.org/shopping-process-order-uml- activity-diagram-example.html?context=activity-examples)?",
      "options": [
        "All the other answers are correct.",
        "The whole process starts at the activity \"Receive Order\" and ends after \"Close Order\".",
        "There is a decision to accept an order then process the \"Fill Order\" activity, otherwise, do the \"Close Order\".",
        "Right before processing the \"Close Order\", we can go back to make the decision on accepting or rejecting the order."
      ],
      "answer": 3,
      "explanation": "Hãy lần theo nhánh từ chối đơn (rejected). Nhánh này đi đến điểm gộp (merge) rồi đến Close Order. Hình không có mũi tên quay lại bước quyết định.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-12.pdf",
        "page": 3,
        "label": "Quiz 06.2 · Đọc sơ đồ lớp, hoạt động và trạng thái",
        "question": 2
      },
      "ocr": false,
      "image": "assets/figures/quiz06.2-002.png",
      "stemVi": "Xem sơ đồ hoạt động ở hình 5.2.2.7. Phát biểu nào sai?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Toàn bộ quy trình bắt đầu ở hoạt động Receive Order (nhận đơn) và kết thúc sau Close Order (đóng đơn).",
        "Có một quyết định chấp nhận đơn để tiếp tục hoạt động Fill Order (chuẩn bị đơn), nếu không thì thực hiện Close Order (đóng đơn).",
        "Ngay trước khi thực hiện Close Order (đóng đơn), có thể quay lại quyết định chấp nhận hoặc từ chối đơn."
      ]
    },
    {
      "id": "quiz-06.2-3",
      "chapter": 5,
      "stem": "Which of the following is correct about the class relationship in Fig5.2.2.3 (https://www.uml-diagrams.org/android-camera-uml-class-diagram- example.html)?",
      "options": [
        "All the other answers are correct.",
        "We cannot implement any method of android.view:: SurfaceHolder in Preview.",
        "We cannot implement any method of android.view::SurfaceView in Preview (except overriding).",
        "We have to to implement all methods of android.view::SurfaceHolder.Callback in Preview."
      ],
      "answer": 0,
      "explanation": "Preview kế thừa SurfaceView và triển khai giao diện SurfaceHolder.Callback nên cần cung cấp các phương thức mà giao diện yêu cầu. Quiz gốc chọn tất cả. Cụm “không thể hiện thực bất kỳ phương thức nào” chỉ nên hiểu trong phạm vi quan hệ được vẽ.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-12.pdf",
        "page": 4,
        "label": "Quiz 06.2 · Đọc sơ đồ lớp, hoạt động và trạng thái",
        "question": 3
      },
      "ocr": false,
      "image": "assets/figures/quiz06.2-004.png",
      "stemVi": "Xem quan hệ giữa các lớp của ứng dụng camera Android ở hình 5.2.2.3. Phát biểu nào đúng theo đáp án gốc?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Không thể hiện thực bất kỳ phương thức nào của android.view::SurfaceHolder trong Preview.",
        "Không thể hiện thực bất kỳ phương thức nào của android.view::SurfaceView trong Preview, ngoại trừ ghi đè (overriding).",
        "Phải hiện thực tất cả phương thức của android.view::SurfaceHolder.Callback trong Preview."
      ]
    },
    {
      "id": "quiz-06.2-4",
      "chapter": 5,
      "stem": "Which of the following is INCORRECT about the class relationship in Fig5.2.2.2 (https://www.uml-diagrams.org/android-camera-uml-class- diagram-example.html)?",
      "options": [
        "Preview is composed of CameraDemo and android.hardware::Camera.",
        "When an instance of class Preview is destroyed, the system should destroy all related instances of CameraDemo and android.hardware::Camera.",
        "A method of CameraDemo cannot access directly to the attribute mHolder of Preview.",
        "A method of Preview cannot access directly to the attribute rawCallback of CameraDemo."
      ],
      "answer": null,
      "explanation": "Hình thoi rỗng biểu thị quan hệ kết tập. Khi xóa Preview, các đối tượng CameraDemo và Camera liên quan vẫn có thể tồn tại. Ký hiệu ~ cho phép truy cập trong cùng gói nên cần biết các lớp thuộc gói nào trước khi kết luận.",
      "answerOrigin": "source-disputed",
      "source": {
        "path": "Quiz-12.pdf",
        "page": 5,
        "label": "Quiz 06.2 · Đọc sơ đồ lớp, hoạt động và trạng thái",
        "question": 4
      },
      "ocr": false,
      "image": "assets/figures/quiz06.2-004.png",
      "sourceAnswer": 1,
      "stemVi": "Xem quan hệ giữa các lớp của ứng dụng camera Android ở hình 5.2.2.2. Phát biểu nào sai?",
      "optionsVi": [
        "Preview được cấu thành từ CameraDemo và android.hardware::Camera.",
        "Khi một thể hiện của lớp Preview bị hủy, hệ thống phải hủy tất cả thể hiện CameraDemo và android.hardware::Camera có liên quan.",
        "Một phương thức của CameraDemo không thể truy cập trực tiếp thuộc tính mHolder của Preview.",
        "Một phương thức của Preview không thể truy cập trực tiếp thuộc tính rawCallback của CameraDemo."
      ]
    },
    {
      "id": "quiz-06.2-5",
      "chapter": 5,
      "stem": "Which of the following is correct about the class relationship in Fig5.2.2.4 (https://www.uml-diagrams.org/examples/online-shopping-domain- uml-diagram-example.html?context=cls-examples)?",
      "options": [
        "All the other answers are correct.",
        "A Customer object consists of only one Account object.",
        "A WebUser object relates to only one (or is a) Customer object, but a Customer object may relate to one or no WebUser object.",
        "An Account may have no or many Payment."
      ],
      "answer": 0,
      "explanation": "Đọc con số ở đầu đối diện của mỗi đường liên kết. Mỗi Customer có một Account và có thể chưa có WebUser. Mỗi WebUser gắn với một Customer. Ký hiệu 0..* cho biết một Account có thể có từ 0 đến nhiều Payment.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-12.pdf",
        "page": 6,
        "label": "Quiz 06.2 · Đọc sơ đồ lớp, hoạt động và trạng thái",
        "question": 5
      },
      "ocr": false,
      "image": "assets/figures/quiz06.2-006.png",
      "stemVi": "Xem sơ đồ lớp của hệ thống mua sắm trực tuyến ở hình 5.2.2.4. Phát biểu nào đúng?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Một đối tượng Customer gồm đúng một đối tượng Account.",
        "Một đối tượng WebUser liên kết với đúng một đối tượng Customer hoặc là một Customer, nhưng một Customer có thể liên kết với một WebUser hoặc không có WebUser nào.",
        "Một Account có thể không có Payment nào hoặc có nhiều Payment."
      ]
    },
    {
      "id": "quiz-06.2-6",
      "chapter": 5,
      "stem": "Which of the following is CORECT about the state-chart diagram in Fig5.2.2.9 (https://www.uml-diagrams.org/examples/online-shopping-user- account-state-diagram-example.html?context=stm-examples)?",
      "options": [
        "After creating a user account, it is in New state and can only be changed into Active state on an \"activate\" event.",
        "There are only four \"real\" states: New, Active, Suspended, Closed.",
        "All the other answers are correct.",
        "When in Active state, a user account can be changed into Suspended state on some event such as \"suspend\" and \"lock\"."
      ],
      "answer": null,
      "explanation": "Quiz gốc chọn tất cả, nhưng từ New còn có hai đường chuyển sang Suspended khi xảy ra dormant và sang Closed khi xảy ra cancel. Vì thế, nhận định “New chỉ có thể chuyển sang Active” mâu thuẫn với hình.",
      "answerOrigin": "source-disputed",
      "source": {
        "path": "Quiz-12.pdf",
        "page": 7,
        "label": "Quiz 06.2 · Đọc sơ đồ lớp, hoạt động và trạng thái",
        "question": 6
      },
      "ocr": false,
      "image": "assets/figures/quiz06.2-007.png",
      "sourceAnswer": 2,
      "stemVi": "Xem sơ đồ trạng thái tài khoản ở hình 5.2.2.9. Phát biểu nào đúng theo đáp án gốc?",
      "optionsVi": [
        "Sau khi tạo, tài khoản ở trạng thái New và chỉ có thể chuyển sang Active khi có sự kiện activate.",
        "Chỉ có bốn trạng thái thực sự gồm New, Active, Suspended và Closed.",
        "Tất cả các phương án khác đều đúng.",
        "Khi ở trạng thái Active, tài khoản có thể chuyển sang Suspended khi có sự kiện như suspend hoặc lock."
      ]
    },
    {
      "id": "quiz-06.2-7",
      "chapter": 5,
      "stem": "Which of the following is INCORRECT about the state-chart diagram?",
      "options": [
        "There may be some actions defined inside a state such as actions that are performed when entering a state.",
        "Any transition should have an event.",
        "Names of states in general are adjectives.",
        "There is for some circumstance a transition point to nowhere."
      ],
      "answer": null,
      "explanation": "Quiz gốc bác bỏ việc vẽ mũi tên chuyển trạng thái mà không có đích hợp lệ. Tuy nhiên, một bước chuyển cũng có thể tự xảy ra khi hoạt động hoàn tất, nên khẳng định mọi bước chuyển đều cần sự kiện được ghi rõ cũng dễ gây hiểu nhầm.",
      "answerOrigin": "source-disputed",
      "source": {
        "path": "Quiz-12.pdf",
        "page": 8,
        "label": "Quiz 06.2 · Đọc sơ đồ lớp, hoạt động và trạng thái",
        "question": 7
      },
      "ocr": false,
      "sourceAnswer": 3,
      "stemVi": "Nhận định nào sai về sơ đồ trạng thái?",
      "optionsVi": [
        "Có thể định nghĩa hành động bên trong một trạng thái, chẳng hạn hành động được thực hiện khi đi vào trạng thái đó.",
        "Mọi chuyển trạng thái đều phải có một sự kiện.",
        "Tên trạng thái nhìn chung là các tính từ.",
        "Trong một số trường hợp, có thể có một chuyển trạng thái không trỏ đến đâu cả."
      ]
    },
    {
      "id": "quiz-06.2-8",
      "chapter": 5,
      "stem": "Which of the following is INCORRECT about the class relationship in Fig5.2.2.5 (https://www.uml-diagrams.org/examples/online-shopping- domain-uml-diagram-example.html?context=cls-examples)?",
      "options": [
        "A ShoppingCart object will generate an Order object.",
        "An Order object has many LineItem objects, each is a Product object.",
        "A ShoppingCart object has many LineItem objects, each is a Product object.",
        "An Order may have no or many Payment."
      ],
      "answer": null,
      "explanation": "Sơ đồ chỉ cho biết các lớp liên kết với nhau, chưa đủ để kết luận ShoppingCart tạo Order. Mặt khác, LineItem liên kết với Product và lưu số lượng, giá bán. Gọi chính LineItem là Product cũng chưa chính xác.",
      "answerOrigin": "source-disputed",
      "source": {
        "path": "Quiz-12.pdf",
        "page": 9,
        "label": "Quiz 06.2 · Đọc sơ đồ lớp, hoạt động và trạng thái",
        "question": 8
      },
      "ocr": false,
      "image": "assets/figures/quiz06.2-006.png",
      "sourceAnswer": 0,
      "stemVi": "Xem sơ đồ lớp của hệ thống mua sắm trực tuyến ở hình 5.2.2.5. Phát biểu nào sai?",
      "optionsVi": [
        "Một đối tượng ShoppingCart sẽ tạo ra một đối tượng Order.",
        "Một đối tượng Order có nhiều đối tượng LineItem, mỗi LineItem là một đối tượng Product.",
        "Một đối tượng ShoppingCart có nhiều đối tượng LineItem, mỗi LineItem là một đối tượng Product.",
        "Một Order có thể không có Payment nào hoặc có nhiều Payment."
      ]
    },
    {
      "id": "quiz-06.2-9",
      "chapter": 5,
      "stem": "Which of the following is CORECT about the activity diagram in Fig5.2.2.8 (https://www.uml-diagrams.org/document-management-uml-activity- diagram-example.html)?",
      "options": [
        "The role Receiver is also the role Approver.",
        "All the other answers are correct.",
        "The \"Change Request\" is al so an activity.",
        "The role Author is in charged for only \"Create\" and \"Update\" activities."
      ],
      "answer": 3,
      "explanation": "Hai hoạt động Create và Update nằm trong làn của Author. Change Request là dữ liệu được xử lý. Reviewer và Approver nằm ở hai làn riêng nên không thể mặc nhiên xem họ là cùng một vai trò.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-12.pdf",
        "page": 10,
        "label": "Quiz 06.2 · Đọc sơ đồ lớp, hoạt động và trạng thái",
        "question": 9
      },
      "ocr": false,
      "image": "assets/figures/quiz06.2-009.png",
      "stemVi": "Xem sơ đồ hoạt động quản lý tài liệu ở hình 5.2.2.8. Phát biểu nào đúng?",
      "optionsVi": [
        "Vai trò Receiver cũng chính là vai trò Approver.",
        "Tất cả các phương án khác đều đúng.",
        "Change Request (yêu cầu thay đổi) cũng là một hoạt động.",
        "Vai trò Author chỉ chịu trách nhiệm cho các hoạt động Create (tạo) và Update (cập nhật)."
      ]
    },
    {
      "id": "quiz-06.2-10",
      "chapter": 5,
      "stem": "Which of the following is correct about the class relationship in Fig5.2.2.1 (https://www.uml-diagrams.org/android-camera-uml-class-diagram- example.html)?",
      "options": [
        "Preview is a sub-class of android.view::SurfaceHolder.Callback and implement the interface android.view::SurfaceView.",
        "Preview is a sub-class of android.view::SurfaceView and implement the interface android.view::SurfaceHolder.Callback.",
        "All the other answers are correct.",
        "android.view::SurfaceHolder is the super-class of android.view::SurfaceHolder.Callback."
      ],
      "answer": 1,
      "explanation": "Nét liền với tam giác rỗng cho biết Preview kế thừa SurfaceView. Nét đứt với tam giác rỗng cho biết Preview triển khai giao diện SurfaceHolder.Callback.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-12.pdf",
        "page": 11,
        "label": "Quiz 06.2 · Đọc sơ đồ lớp, hoạt động và trạng thái",
        "question": 10
      },
      "ocr": false,
      "image": "assets/figures/quiz06.2-004.png",
      "stemVi": "Xem sơ đồ lớp của ứng dụng camera Android ở hình 5.2.2.1. Quan hệ nào đúng?",
      "optionsVi": [
        "Preview là lớp con của android.view::SurfaceHolder.Callback và hiện thực interface android.view::SurfaceView.",
        "Preview là lớp con của android.view::SurfaceView và hiện thực interface android.view::SurfaceHolder.Callback.",
        "Tất cả các phương án khác đều đúng.",
        "android.view::SurfaceHolder là lớp cha của android.view::SurfaceHolder.Callback."
      ]
    },
    {
      "id": "quiz-07.1-1",
      "chapter": 6,
      "stem": "What is an architectural pattern?",
      "options": [
        "Stylized description of any good (architectural) design practice, which has been tried and tested in different environments.",
        "Stylized description of any good example about implementing computer program.",
        "Stylized description of any good example about designing a user user interface.",
        "None of the other answers is correct."
      ],
      "answer": 0,
      "explanation": "Mẫu kiến trúc mô tả một cách tổ chức hệ thống từng phát huy hiệu quả trong nhiều dự án. Mẫu cho biết nên áp dụng khi nào, các thành phần phối hợp ra sao và có những ưu nhược điểm gì.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-13.pdf",
        "page": 1,
        "label": "Quiz 07.1 · Thiết kế kiến trúc",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Mẫu kiến trúc (architectural pattern) là gì?",
      "optionsVi": [
        "Mô tả theo khuôn mẫu về một thực hành thiết kế kiến trúc tốt, đã được thử nghiệm và kiểm chứng trong nhiều môi trường.",
        "Mô tả theo khuôn mẫu về một ví dụ tốt trong việc hiện thực chương trình máy tính.",
        "Mô tả theo khuôn mẫu về một ví dụ tốt trong việc thiết kế giao diện người dùng.",
        "Các phương án khác đều sai."
      ]
    },
    {
      "id": "quiz-07.1-2",
      "chapter": 6,
      "stem": "Which of the following is NOT acceptable in software architecture decision?",
      "options": [
        "Use important and non-replaceable components to make the system stable for increase the maintainability.",
        "Secure important components for security.",
        "Localize safety-critical features in a small number of sub-systems to increase safety.",
        "Critical components should be deployed on the same machine rather than distributed around the network to have better performance."
      ],
      "answer": 0,
      "explanation": "Thành phần càng khó thay thế thì việc sửa chữa, nâng cấp càng tốn công. Muốn phần mềm dễ bảo trì, cần phân định rõ trách nhiệm và giao diện của từng thành phần.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-13.pdf",
        "page": 2,
        "label": "Quiz 07.1 · Thiết kế kiến trúc",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Quyết định kiến trúc nào không phù hợp trong các lựa chọn?",
      "optionsVi": [
        "Sử dụng các thành phần quan trọng và không thể thay thế để làm hệ thống ổn định, qua đó tăng khả năng bảo trì.",
        "Bảo vệ các thành phần quan trọng để tăng tính bảo mật.",
        "Tập trung các chức năng liên quan nghiêm trọng đến an toàn trong một số ít hệ con để tăng tính an toàn.",
        "Triển khai các thành phần then chốt trên cùng một máy thay vì phân tán trên mạng để có hiệu năng tốt hơn."
      ]
    },
    {
      "id": "quiz-07.1-3",
      "chapter": 6,
      "stem": "Which of the following relationships between architectural views and UML diagrams are correct?",
      "options": [
        "All the other answers are correct.",
        "Logical: state-chart diagram; process: sequence diagram; development: component diagram; physical: deployment.",
        "Logical: class diagram; process: activity diagram; development: component diagram; physical: deployment.",
        "Logical: class diagram; process: sequence diagram; development: component diagram; physical: deployment."
      ],
      "answer": 2,
      "explanation": "Góc nhìn logic dùng sơ đồ lớp. Góc nhìn tiến trình dùng sơ đồ hoạt động. Góc nhìn phát triển dùng sơ đồ thành phần. Góc nhìn vật lý dùng sơ đồ triển khai. Trong thực tế, một sơ đồ có thể hỗ trợ nhiều góc nhìn.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-13.pdf",
        "page": 2,
        "label": "Quiz 07.1 · Thiết kế kiến trúc",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Theo bài giảng, mỗi góc nhìn kiến trúc tương ứng với sơ đồ UML nào?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Góc nhìn logic dùng sơ đồ trạng thái, góc nhìn tiến trình dùng sơ đồ tuần tự, góc nhìn phát triển dùng sơ đồ thành phần, góc nhìn vật lý dùng sơ đồ triển khai.",
        "Góc nhìn logic dùng sơ đồ lớp, góc nhìn tiến trình dùng sơ đồ hoạt động, góc nhìn phát triển dùng sơ đồ thành phần, góc nhìn vật lý dùng sơ đồ triển khai.",
        "Góc nhìn logic dùng sơ đồ lớp, góc nhìn tiến trình dùng sơ đồ tuần tự, góc nhìn phát triển dùng sơ đồ thành phần, góc nhìn vật lý dùng sơ đồ triển khai."
      ]
    },
    {
      "id": "quiz-07.1-4",
      "chapter": 6,
      "stem": "Software architectures ___ .",
      "options": [
        "Are high-level/abstraction designs.",
        "All the other answers are correct.",
        "Are low-level designs to program.",
        "Model the connections between hardware/components."
      ],
      "answer": 0,
      "explanation": "Kiến trúc cho biết hệ thống gồm những thành phần chính nào và chúng liên hệ với nhau ra sao. Thuật toán bên trong từng thành phần thuộc bước thiết kế chi tiết.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-13.pdf",
        "page": 2,
        "label": "Quiz 07.1 · Thiết kế kiến trúc",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Kiến trúc phần mềm (software architecture) là gì?",
      "optionsVi": [
        "Là các thiết kế ở mức cao, có tính trừu tượng.",
        "Tất cả các phương án khác đều đúng.",
        "Là các thiết kế mức thấp để lập trình.",
        "Mô hình hóa các kết nối giữa phần cứng hoặc các thành phần."
      ]
    },
    {
      "id": "quiz-07.1-5",
      "chapter": 6,
      "stem": "Which is INCORRECT about the 4+1 (view) models in software architecture.",
      "options": [
        "Use-case view shows the use-cases or scenarios.",
        "Process view shows how, at runtime, the system is composed of interacting processes.",
        "Development or Implementation view is for presenting how the components/sub-systems are distributed around the network.",
        "Logical view shows the key abstractions in the system as objects and classes."
      ],
      "answer": 2,
      "explanation": "Góc nhìn phát triển mô tả cách tổ chức mã thành các gói và thành phần. Góc nhìn vật lý mới cho biết mỗi thành phần chạy trên máy nào và các máy kết nối ra sao.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-13.pdf",
        "page": 3,
        "label": "Quiz 07.1 · Thiết kế kiến trúc",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Phát biểu nào sai về mô hình kiến trúc 4+1?",
      "optionsVi": [
        "Góc nhìn use case thể hiện các trường hợp sử dụng hoặc kịch bản.",
        "Góc nhìn tiến trình thể hiện hệ thống được tạo thành từ các tiến trình tương tác như thế nào khi chạy.",
        "Góc nhìn phát triển hoặc hiện thực thể hiện cách các thành phần, hệ con được phân bố trên mạng.",
        "Góc nhìn logic thể hiện các khái niệm trừu tượng chủ chốt của hệ thống dưới dạng đối tượng và lớp."
      ]
    },
    {
      "id": "quiz-07.1-6",
      "chapter": 6,
      "stem": "Software architecture design is ___ .",
      "options": [
        "An early stage in software design",
        "Often carried out in parallel with some specification activities.",
        "All the other answers are correct.",
        "Basically to identify major system components and their communications"
      ],
      "answer": 2,
      "explanation": "Nó thường diễn ra sớm, có thể song song với hoạt động yêu cầu, và xác định các thành phần chính cùng cách giao tiếp. Cả ba nhận xét đều phù hợp vì kiến trúc là cầu nối giữa yêu cầu và thiết kế.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-13.pdf",
        "page": 3,
        "label": "Quiz 07.1 · Thiết kế kiến trúc",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Thiết kế kiến trúc có những đặc điểm nào?",
      "optionsVi": [
        "Là một giai đoạn sớm trong thiết kế phần mềm.",
        "Thường được thực hiện song song với một số hoạt động đặc tả.",
        "Tất cả các phương án khác đều đúng.",
        "Về cơ bản nhằm xác định các thành phần chính của hệ thống và cách chúng trao đổi với nhau."
      ]
    },
    {
      "id": "quiz-07.1-7",
      "chapter": 6,
      "stem": "Which of the following is acceptable in software architecture decision?",
      "options": [
        "Making layers to hide key component/data to increase the Security.",
        "Accepting duplicated components to increase the Availability",
        "All the other answers are correct.",
        "Localizing the kernel functions and minimizing the interaction between components to increase the performance."
      ],
      "answer": 2,
      "explanation": "Phân tầng giúp bảo vệ dữ liệu quan trọng. Dự phòng giúp hệ thống tiếp tục hoạt động khi xảy ra sự cố. Giảm trao đổi không cần thiết giúp cải thiện hiệu năng. Mỗi cách đều có chi phí riêng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-13.pdf",
        "page": 3,
        "label": "Quiz 07.1 · Thiết kế kiến trúc",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Những quyết định kiến trúc nào có thể phù hợp?",
      "optionsVi": [
        "Tổ chức các tầng để che giấu thành phần hoặc dữ liệu chủ chốt nhằm tăng tính bảo mật.",
        "Chấp nhận nhân bản thành phần để tăng tính sẵn sàng.",
        "Tất cả các phương án khác đều đúng.",
        "Tập trung các chức năng lõi và giảm thiểu tương tác giữa các thành phần để tăng hiệu năng."
      ]
    },
    {
      "id": "quiz-07.1-8",
      "chapter": 6,
      "stem": "Software architecture is decided based on _____.",
      "options": [
        "All the other answers are correct.",
        "Functional and non-functional requirements.",
        "Pre-defined decision criteria",
        "Application types and equivalent architectures."
      ],
      "answer": 0,
      "explanation": "Loại ứng dụng và các hệ thống tương tự giúp nhóm tìm phương án ban đầu. Yêu cầu chức năng và phi chức năng cho biết giải pháp phải đáp ứng điều gì. Tiêu chí đánh giá giúp so sánh các phương án.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-13.pdf",
        "page": 4,
        "label": "Quiz 07.1 · Thiết kế kiến trúc",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Quyết định kiến trúc dựa trên những gì?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Yêu cầu chức năng và phi chức năng.",
        "Các tiêu chí ra quyết định được xác định trước.",
        "Loại ứng dụng và các kiến trúc tương ứng."
      ]
    },
    {
      "id": "quiz-07.1-9",
      "chapter": 6,
      "stem": "The 4+1 (view) models in software architecture design are ___.",
      "options": [
        "All the other answers are correct.",
        "Logical, Process, Development, Physical, and Use-case or Scenario.",
        "Context, Interaction, Behavioral, State, and Data.",
        "Static, Dynamic, Process, Implementation, and Deployment."
      ],
      "answer": 1,
      "explanation": "Bốn góc nhìn là logic, tiến trình, phát triển và vật lý. Phần “+1” là các kịch bản sử dụng giúp kiểm tra xem bốn góc nhìn có phối hợp được với nhau hay không.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-13.pdf",
        "page": 4,
        "label": "Quiz 07.1 · Thiết kế kiến trúc",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Các góc nhìn trong mô hình 4+1 là gì?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Logic, tiến trình, phát triển, vật lý và use case hoặc kịch bản.",
        "Ngữ cảnh, tương tác, hành vi, trạng thái và dữ liệu.",
        "Tĩnh, động, tiến trình, hiện thực và triển khai."
      ]
    },
    {
      "id": "quiz-07.1-10",
      "chapter": 6,
      "stem": "In software architecture design, which of the following decomposition approaches can be used?",
      "options": [
        "None of the other answers is correct.",
        "Minimum coupling (less inter-component connections/relations) and Maximum cohesion (more inner-component connection relations).",
        "Balancing both inner-components and inter-components connections/relations (cohesion ~ coupling).",
        "Maximum coupling (more inter-component connections/relations) and minimum cohesion (less inner-component connection relations)."
      ],
      "answer": 1,
      "explanation": "Nên đặt các chức năng liên quan chặt chẽ vào cùng thành phần (cohesion cao) và giảm sự phụ thuộc giữa các thành phần (coupling thấp). Nhờ vậy, sửa một phần ít gây ảnh hưởng đến các phần khác.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-13.pdf",
        "page": 4,
        "label": "Quiz 07.1 · Thiết kế kiến trúc",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Khi phân rã kiến trúc, hướng nào phù hợp?",
      "optionsVi": [
        "Các phương án khác đều sai.",
        "Giảm tối đa coupling, tức ít liên kết giữa các thành phần, và tăng tối đa cohesion, tức nhiều liên kết bên trong mỗi thành phần.",
        "Cân bằng các liên kết bên trong và giữa các thành phần, tức cohesion xấp xỉ coupling.",
        "Tăng tối đa coupling, tức nhiều liên kết giữa các thành phần, và giảm tối đa cohesion, tức ít liên kết bên trong mỗi thành phần."
      ]
    },
    {
      "id": "quiz-07.2-1",
      "chapter": 6,
      "stem": "To increase performance, which of the following is a good choice?",
      "options": [
        "Hide kernel functions in deep layers.",
        "Localizing the kernel functions and minimizing the interaction between components.",
        "Duplicate kernel functions.",
        "All the other answers are correct."
      ],
      "answer": 1,
      "explanation": "Đặt các chức năng thường xuyên gọi nhau ở gần nhau giúp giảm thời gian truyền dữ liệu qua mạng và chi phí gọi từ xa.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-14.pdf",
        "page": 1,
        "label": "Quiz 07.2 · Chọn kiến trúc theo yêu cầu",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Giải pháp nào phù hợp nhất để tăng hiệu năng (performance)?",
      "optionsVi": [
        "Che giấu các chức năng lõi trong những tầng sâu.",
        "Tập trung các chức năng lõi và giảm thiểu tương tác giữa các thành phần.",
        "Nhân bản các chức năng lõi.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-07.2-2",
      "chapter": 6,
      "stem": "To increase maintainability, which of the following is a good choice?",
      "options": [
        "Use fine-grain, replaceable components.",
        "Duplicate key components.",
        "All the other answers are correct.",
        "Localize safety-critical features in a small number of sub-system."
      ],
      "answer": 0,
      "explanation": "Thành phần đủ nhỏ, trách nhiệm rõ và có thể thay thế giúp khoanh phạm vi thay đổi. Chỉ nhân bản thành phần hoặc gom chức năng an toàn không trực tiếp giải quyết mục tiêu bảo trì trong câu này.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-14.pdf",
        "page": 2,
        "label": "Quiz 07.2 · Chọn kiến trúc theo yêu cầu",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Giải pháp nào giúp phần mềm dễ bảo trì hơn (maintainability)?",
      "optionsVi": [
        "Sử dụng các thành phần nhỏ và có thể thay thế.",
        "Nhân bản các thành phần chủ chốt.",
        "Tất cả các phương án khác đều đúng.",
        "Tập trung các chức năng liên quan nghiêm trọng đến an toàn trong một số ít hệ con."
      ]
    },
    {
      "id": "quiz-07.2-3",
      "chapter": 6,
      "stem": "To increase security, which of the following is a good choice?",
      "options": [
        "Localizing the key components/data and minimizing the interaction between those components.",
        "All the other answers are correct.",
        "Duplicate key components/data.",
        "Hide key components/data in layers."
      ],
      "answer": 3,
      "explanation": "Đặt dữ liệu quan trọng ở các tầng bên trong giúp kiểm soát đường truy cập. Mỗi tầng cần thực sự kiểm tra quyền truy cập thì cách tổ chức này mới phát huy hiệu quả.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-14.pdf",
        "page": 2,
        "label": "Quiz 07.2 · Chọn kiến trúc theo yêu cầu",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Theo bài giảng, giải pháp nào giúp tăng tính bảo mật (security)?",
      "optionsVi": [
        "Tập trung thành phần, dữ liệu chủ chốt và giảm thiểu tương tác giữa những thành phần đó.",
        "Tất cả các phương án khác đều đúng.",
        "Nhân bản các thành phần hoặc dữ liệu chủ chốt.",
        "Che giấu thành phần, dữ liệu chủ chốt trong các tầng."
      ]
    },
    {
      "id": "quiz-07.2-4",
      "chapter": 6,
      "stem": "Suppose that we can only have the following architectures for a university management system, which is the best selection?",
      "options": [
        "Repository: data and kernel components can be in the repository and other sub-systems can be separated.",
        "MVC: the university data as model, kernel functions as controllers and others are views.",
        "Compiler: allow to compile data and computational results.",
        "Client-server, each client is a computation station and the server is to provide and collect data: maximize the computation in the client."
      ],
      "answer": 0,
      "explanation": "Bộ phận đào tạo, quản lý sinh viên và lập báo cáo đều cần dùng chung dữ liệu. Kho dữ liệu tập trung (repository) giúp các bộ phận cùng tra cứu và cập nhật một nguồn dữ liệu nhất quán.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-14.pdf",
        "page": 2,
        "label": "Quiz 07.2 · Chọn kiến trúc theo yêu cầu",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Trong các phương án sau, kiến trúc nào phù hợp nhất cho hệ thống quản lý trường đại học?",
      "optionsVi": [
        "Repository, dữ liệu và thành phần lõi có thể nằm trong kho dùng chung, các hệ con khác có thể được tách riêng.",
        "MVC, dữ liệu của trường là Model, chức năng lõi là Controller và những phần còn lại là View.",
        "Compiler, cho phép biên dịch dữ liệu và kết quả tính toán.",
        "Client–server, mỗi client là một trạm tính toán, server cung cấp và thu thập dữ liệu, tối đa hóa việc tính toán tại client."
      ]
    },
    {
      "id": "quiz-07.2-5",
      "chapter": 6,
      "stem": "Which of the following is correct about using architectural patterns?",
      "options": [
        "Only famous patterns can be used.",
        "Each pattern can only be implemented in some programming language.",
        "None of the other answers is correct.",
        "In a software, only one pattern can be used."
      ],
      "answer": 2,
      "explanation": "Một hệ thống có thể kết hợp nhiều mẫu kiến trúc. Cần chọn mẫu theo yêu cầu và bối cảnh của dự án. Mức độ phổ biến hay ngôn ngữ lập trình không quyết định mẫu nào phù hợp nhất.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-14.pdf",
        "page": 3,
        "label": "Quiz 07.2 · Chọn kiến trúc theo yêu cầu",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Nhận định nào đúng về cách dùng mẫu kiến trúc?",
      "optionsVi": [
        "Chỉ được sử dụng những mẫu nổi tiếng.",
        "Mỗi mẫu chỉ có thể được hiện thực bằng một số ngôn ngữ lập trình.",
        "Các phương án khác đều sai.",
        "Trong một phần mềm chỉ được sử dụng một mẫu."
      ]
    },
    {
      "id": "quiz-07.2-6",
      "chapter": 6,
      "stem": "Which of the following architectural pattern can be used in general for information systems (multi-users, centralized data)?",
      "options": [
        "Client-server architecture: clients are applications and the server is only for data.",
        "All the architectures in the other answers are good to be used.",
        "Language processing system architecture: the Translator component is for checking syntax and semantic from the users, the Interpreter component is for executing verified commands from the users.",
        "Layer architecture: user interface, user communications (and authentication), information retrieval, and system database layers."
      ],
      "answer": 3,
      "explanation": "Kiến trúc phân tầng tách phần giao diện, giao tiếp và xác thực, truy xuất thông tin và lưu trữ dữ liệu. Mỗi tầng phụ trách một nhóm công việc riêng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-14.pdf",
        "page": 3,
        "label": "Quiz 07.2 · Chọn kiến trúc theo yêu cầu",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Theo bài giảng, mẫu kiến trúc nào phù hợp với hệ thống thông tin có nhiều người dùng và dữ liệu tập trung?",
      "optionsVi": [
        "Kiến trúc client–server, các client là ứng dụng và server chỉ phục vụ dữ liệu.",
        "Tất cả kiến trúc nêu trong các phương án còn lại đều phù hợp để sử dụng.",
        "Kiến trúc hệ thống xử lý ngôn ngữ, thành phần Translator kiểm tra cú pháp và ngữ nghĩa đầu vào của người dùng, thành phần Interpreter thực thi các lệnh đã kiểm tra.",
        "Kiến trúc phân lớp gồm các tầng giao diện người dùng, giao tiếp người dùng và xác thực, truy xuất thông tin, cơ sở dữ liệu hệ thống."
      ]
    },
    {
      "id": "quiz-07.2-7",
      "chapter": 6,
      "stem": "To increase safety, which of the following is a good choice?",
      "options": [
        "Use fine-grain, replaceable components.",
        "All the other answers are correct.",
        "Duplicate key components.",
        "Localize safety-critical features in a small number of sub-system."
      ],
      "answer": 3,
      "explanation": "Tập trung các chức năng liên quan đến an toàn vào một số ít hệ thống con giúp dễ phân tích và kiểm tra nguy cơ gây hại. Trong khi đó, bảo mật (security) tập trung vào việc ngăn truy cập và thao tác trái phép.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-14.pdf",
        "page": 3,
        "label": "Quiz 07.2 · Chọn kiến trúc theo yêu cầu",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Giải pháp nào giúp tăng độ an toàn khi vận hành (safety)?",
      "optionsVi": [
        "Sử dụng các thành phần nhỏ và có thể thay thế.",
        "Tất cả các phương án khác đều đúng.",
        "Nhân bản các thành phần chủ chốt.",
        "Tập trung các chức năng thiết yếu cho an toàn vào một số ít hệ thống con."
      ]
    },
    {
      "id": "quiz-07.2-8",
      "chapter": 6,
      "stem": "Suppose that we can only have the following architectures for a child tracking app running on a mobile device, which is the best selection?",
      "options": [
        "Compiler: allow to compile data and computational results.",
        "Client-server, each client is a computation station and the server is to provide and collect data: maximize the computation in the client.",
        "Repository: data and kernel components can be in the repository and other sub-systems can be separated.",
        "MVC: Model-View-Controller."
      ],
      "answer": 3,
      "explanation": "MVC tách phần quản lý dữ liệu, giao diện hiển thị và phần xử lý thao tác người dùng. Nhóm có thể thay đổi giao diện di động mà ít ảnh hưởng đến cách quản lý dữ liệu.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-14.pdf",
        "page": 4,
        "label": "Quiz 07.2 · Chọn kiến trúc theo yêu cầu",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Trong các phương án sau, kiến trúc nào phù hợp nhất với ứng dụng theo dõi trẻ trên điện thoại?",
      "optionsVi": [
        "Compiler, cho phép biên dịch dữ liệu và kết quả tính toán.",
        "Client–server, mỗi client là một trạm tính toán, server cung cấp và thu thập dữ liệu, tối đa hóa việc tính toán tại client.",
        "Repository, dữ liệu và thành phần lõi có thể nằm trong kho dùng chung, các hệ con khác có thể được tách riêng.",
        "MVC, Model–View–Controller."
      ]
    },
    {
      "id": "quiz-07.2-9",
      "chapter": 6,
      "stem": "Suppose that we can only have the following architectures for a distributed computation system, which is the best selection?",
      "options": [
        "Client-server, each client is a computation station and the server is to provide and collect data: maximize the computation in the client.",
        "Compiler: allow to compile data and computational results.",
        "All the other answers are correct.",
        "Layer, the user-interface is on web: allows multi-platform and mutual data in computation."
      ],
      "answer": 0,
      "explanation": "Trong phương án máy khách – máy chủ của đề, máy chủ phân phối dữ liệu và thu kết quả. Nhiều máy khách cùng chia nhau thực hiện phần tính toán.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-14.pdf",
        "page": 4,
        "label": "Quiz 07.2 · Chọn kiến trúc theo yêu cầu",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Trong các phương án sau, kiến trúc nào phù hợp nhất cho hệ thống tính toán phân tán?",
      "optionsVi": [
        "Client–server, mỗi client là một trạm tính toán, server cung cấp và thu thập dữ liệu, tối đa hóa việc tính toán tại client.",
        "Compiler, cho phép biên dịch dữ liệu và kết quả tính toán.",
        "Tất cả các phương án khác đều đúng.",
        "Phân lớp, giao diện người dùng chạy trên web, hỗ trợ nhiều nền tảng và dùng chung dữ liệu trong tính toán."
      ]
    },
    {
      "id": "quiz-07.2-10",
      "chapter": 6,
      "stem": "Suppose that we can only have the following architectures for an online course registration system, which is the best selection?",
      "options": [
        "Layer, the user-interface is on web: allows multi-platform and mutual registration (courses have limited number of seats).",
        "Client-server, students can install the software on their personal computer/laptop: maximize the computation in the personal computer/laptop.",
        "All the other answers are correct.",
        "Compiler: allows to compile the registration into the language that can be understood by the system."
      ],
      "answer": 0,
      "explanation": "Kiến trúc phân tầng tách giao diện web khỏi phần xử lý đăng ký và lưu dữ liệu. Khi nhiều sinh viên cùng đăng ký chỗ cuối cùng, hệ thống cần kiểm tra số chỗ còn lại trên dữ liệu chung.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-14.pdf",
        "page": 4,
        "label": "Quiz 07.2 · Chọn kiến trúc theo yêu cầu",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Trong các phương án sau, kiến trúc nào phù hợp nhất cho hệ thống đăng ký môn học trực tuyến?",
      "optionsVi": [
        "Phân lớp, giao diện người dùng chạy trên web, hỗ trợ nhiều nền tảng và đăng ký dùng chung, trong đó mỗi môn có số chỗ giới hạn.",
        "Client–server, sinh viên cài phần mềm lên máy cá nhân hoặc laptop, tối đa hóa việc tính toán trên máy cá nhân hoặc laptop.",
        "Tất cả các phương án khác đều đúng.",
        "Compiler, cho phép biên dịch thông tin đăng ký sang ngôn ngữ hệ thống hiểu được."
      ]
    },
    {
      "id": "quiz-10.1-1",
      "chapter": 7,
      "stem": "Which of the following is correct in software implementation?",
      "options": [
        "Well understanding any piece Of code before re-using it",
        "Prior to implementation, programmers need to understand well the detail design, implementation plan and programming standards",
        "All of the other answers are correct.",
        "Implementation = unit implementation + integration"
      ],
      "answer": 2,
      "explanation": "Trước khi viết mã cần hiểu thiết kế, kế hoạch và quy ước. Triển khai gồm xây từng đơn vị và tích hợp, đồng thời cần hiểu mã trước khi tái sử dụng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-19.pdf",
        "page": 1,
        "label": "Quiz 10.1 · Lập trình và tích hợp mã",
        "question": 1
      },
      "ocr": true,
      "stemVi": "Phát biểu nào đúng về triển khai phần mềm?",
      "optionsVi": [
        "Hiểu rõ mọi đoạn mã trước khi tái sử dụng.",
        "Trước khi hiện thực, lập trình viên cần hiểu rõ thiết kế chi tiết, kế hoạch hiện thực và chuẩn lập trình.",
        "Tất cả các phương án khác đều đúng.",
        "Hiện thực bằng hiện thực từng đơn vị cộng với tích hợp."
      ]
    },
    {
      "id": "quiz-10.1-2",
      "chapter": 7,
      "stem": "Which of the following is correct?",
      "options": [
        "All Of the Other answers are correct.",
        "The larger the number of lines of code (LOC), the more complex the program is.",
        "One way to calculate the lines Of code (LOC) is to count all lines in the source code, except open/close block lines (such as lines Of only '{' or ')' in Java).",
        "One way to calculate the lines Of code (LOC) is to count all source code lines (Of programming statements), except all blank and comment lines."
      ],
      "answer": 0,
      "explanation": "Có nhiều quy tắc đếm LOC như bỏ dòng trống, chú thích hoặc dòng chỉ có dấu ngoặc. LOC là chỉ số kích thước thô, không thể tự chứng minh chất lượng hay độ phức tạp của mọi chương trình.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-19.pdf",
        "page": 1,
        "label": "Quiz 10.1 · Lập trình và tích hợp mã",
        "question": 2
      },
      "ocr": true,
      "stemVi": "Điều nào đúng về cách đếm số dòng mã (LOC)?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Số dòng mã LOC càng lớn thì chương trình càng phức tạp.",
        "Một cách tính LOC là đếm tất cả dòng mã nguồn, trừ các dòng chỉ mở hoặc đóng khối, ví dụ dòng chỉ có dấu ngoặc khối trong Java.",
        "Một cách tính LOC là đếm các dòng lệnh mã nguồn, bỏ qua mọi dòng trống và chú thích."
      ]
    },
    {
      "id": "quiz-10.1-3",
      "chapter": 7,
      "stem": "What is the GOLDEN rule in software development?",
      "options": [
        "Can use all software frameworks, professionally.",
        "Design based only on the requirement specification, code/program against the design.",
        "Code as required by software testers.",
        "All of the other answers are correct."
      ],
      "answer": 1,
      "explanation": "Thiết kế cần xuất phát từ đặc tả yêu cầu và mã cần bám thiết kế đã thống nhất. Nếu phát hiện yêu cầu hay thiết kế sai, cần cập nhật có kiểm soát để giữ nhất quán.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-19.pdf",
        "page": 2,
        "label": "Quiz 10.1 · Lập trình và tích hợp mã",
        "question": 3
      },
      "ocr": true,
      "stemVi": "Quy tắc vàng về thiết kế và lập trình trong bài học là gì?",
      "optionsVi": [
        "Có thể sử dụng thành thạo tất cả framework phần mềm.",
        "Thiết kế chỉ dựa trên đặc tả yêu cầu, lập trình theo thiết kế.",
        "Lập trình theo yêu cầu của người kiểm thử phần mềm.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-10.1-4",
      "chapter": 7,
      "stem": "Which of the following is NOT correct in documenting in the source code?",
      "options": [
        "Description Of methods/procedures/functions",
        "Explanation of parameters of methods/procedures/functions",
        "May show some errors in using the code",
        "Must have usage examples"
      ],
      "answer": 3,
      "explanation": "Ví dụ sử dụng có ích nhưng không phải mọi chú thích đều phải có ví dụ. Mô tả mục đích, tham số, kết quả và lỗi có thể xảy ra giúp người dùng API hiểu hợp đồng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-19.pdf",
        "page": 2,
        "label": "Quiz 10.1 · Lập trình và tích hợp mã",
        "question": 4
      },
      "ocr": true,
      "stemVi": "Khi viết chú thích trong mã nguồn, nội dung nào có thể bỏ qua?",
      "optionsVi": [
        "Mô tả các phương thức, thủ tục hoặc hàm.",
        "Giải thích tham số của phương thức, thủ tục hoặc hàm.",
        "Có thể chỉ ra một số lỗi khi sử dụng mã.",
        "Phải có ví dụ sử dụng."
      ]
    },
    {
      "id": "quiz-10.1-5",
      "chapter": 7,
      "stem": "Which Of the following is needed in integration?",
      "options": [
        "Modules used by other modules may need to be built first.",
        "High risk parts should be built and integrated early.",
        "Early integration for reducing risks.",
        "All of the other answers are correct."
      ],
      "answer": 3,
      "explanation": "Ghép các phần mã từ sớm giúp phát hiện xung đột khi còn dễ sửa. Hãy thử trước những phần có rủi ro cao. Nếu một mô-đun chưa sẵn sàng, nhóm có thể dùng phiên bản giả lập (stub) để kiểm tra các phần phụ thuộc vào nó.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-19.pdf",
        "page": 2,
        "label": "Quiz 10.1 · Lập trình và tích hợp mã",
        "question": 5
      },
      "ocr": true,
      "stemVi": "Cần chú ý những gì khi tích hợp mã?",
      "optionsVi": [
        "Các mô-đun được mô-đun khác sử dụng có thể cần được xây dựng trước.",
        "Các phần có rủi ro cao cần được xây dựng và tích hợp sớm.",
        "Tích hợp sớm để giảm rủi ro.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-10.1-6",
      "chapter": 7,
      "stem": "Coding standards/Coding convention",
      "options": [
        "May different in different programming languages.",
        "Is a set of programming guidelines such as programming styles, programming practices and programming methodologies.",
        "All of the other answers are correct.",
        "Consists of the standards on naming convention for class, attribute, method,"
      ],
      "answer": 2,
      "explanation": "Quy ước lập trình hướng dẫn đặt tên, trình bày và thực hành lập trình. Quy ước cụ thể có thể khác giữa ngôn ngữ và dự án.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-19.pdf",
        "page": 3,
        "label": "Quiz 10.1 · Lập trình và tích hợp mã",
        "question": 6
      },
      "ocr": true,
      "stemVi": "Quy chuẩn và quy ước lập trình (coding standards và coding conventions) quy định những gì?",
      "optionsVi": [
        "Có thể khác nhau giữa các ngôn ngữ lập trình.",
        "Là tập hướng dẫn lập trình về phong cách, thực hành và phương pháp lập trình.",
        "Tất cả các phương án khác đều đúng.",
        "Gồm các chuẩn về quy ước đặt tên lớp, thuộc tính, phương thức."
      ]
    },
    {
      "id": "quiz-10.1-7",
      "chapter": 7,
      "stem": "Which part of the code we could inspect to increase the correctness?",
      "options": [
        "Class and class attributes.",
        "All of the other answers are correct.",
        "Class constructors.",
        "Method headers and method bodies."
      ],
      "answer": 1,
      "explanation": "Khi rà soát mã, nhóm có thể kiểm tra cả khai báo lớp, thuộc tính, hàm khởi tạo, tham số và thân phương thức. Lỗi có thể xuất hiện ngay ở cách khai báo hoặc khởi tạo dữ liệu.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-19.pdf",
        "page": 3,
        "label": "Quiz 10.1 · Lập trình và tích hợp mã",
        "question": 7
      },
      "ocr": true,
      "stemVi": "Có thể kiểm tra những phần nào của mã để tăng tính đúng đắn?",
      "optionsVi": [
        "Lớp và các thuộc tính của lớp.",
        "Tất cả các phương án khác đều đúng.",
        "Các hàm khởi tạo của lớp.",
        "Phần khai báo và thân phương thức."
      ]
    },
    {
      "id": "quiz-10.1-8",
      "chapter": 7,
      "stem": "What are advantages/disadvantages in documenting and commenting the source code?",
      "options": [
        "The more the explanation (especially in mother tongue languages), the easier the understanding",
        "Make source code be tidy and short.",
        "All of the other answers are correct.",
        "Easy to read and understand before reusing or modifying the source code but costly in documenting and commenting"
      ],
      "answer": 3,
      "explanation": "Tài liệu tốt giúp hiểu mã trước khi sửa hay tái sử dụng. Nó cần thời gian viết và cập nhật để tránh lệch khỏi hành vi thực tế của mã.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-19.pdf",
        "page": 3,
        "label": "Quiz 10.1 · Lập trình và tích hợp mã",
        "question": 8
      },
      "ocr": true,
      "stemVi": "Ưu điểm và chi phí của việc ghi tài liệu, chú thích mã là gì?",
      "optionsVi": [
        "Càng nhiều giải thích, đặc biệt bằng tiếng mẹ đẻ, thì càng dễ hiểu.",
        "Làm mã nguồn gọn gàng và ngắn.",
        "Tất cả các phương án khác đều đúng.",
        "Giúp dễ đọc hiểu trước khi tái sử dụng hoặc sửa mã nhưng tốn công viết tài liệu và chú thích."
      ]
    },
    {
      "id": "quiz-10.1-9",
      "chapter": 7,
      "stem": "What is code integration?",
      "options": [
        "Merge separated codes that developed by several developers into one.",
        "Each developer has his/her own version of the main code.",
        "All of the other answers are correct.",
        "Compile codes on different hardware to make sure it works well."
      ],
      "answer": 0,
      "explanation": "Tích hợp mã là ghép các phần do nhiều người phát triển riêng thành một hệ thống rồi kiểm tra xem chúng có hoạt động cùng nhau hay không.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-19.pdf",
        "page": 4,
        "label": "Quiz 10.1 · Lập trình và tích hợp mã",
        "question": 9
      },
      "ocr": true,
      "stemVi": "Tích hợp mã là gì?",
      "optionsVi": [
        "Gộp các đoạn mã do nhiều lập trình viên phát triển riêng thành một.",
        "Mỗi lập trình viên có một phiên bản mã chính của riêng mình.",
        "Tất cả các phương án khác đều đúng.",
        "Biên dịch mã trên các phần cứng khác nhau để bảo đảm mã hoạt động tốt."
      ]
    },
    {
      "id": "quiz-10.1-10",
      "chapter": 7,
      "stem": "Which of the following is NOT correct in code inspection?",
      "options": [
        "Have to outsource the code inspection to the outside inspectors",
        "Can reveal defeats in programming",
        "Need an inspection checklist",
        "Can not replace the software testing"
      ],
      "answer": 0,
      "explanation": "Các thành viên trong nhóm có thể kiểm tra chéo mã nguồn bằng một danh sách tiêu chí. Nhóm vẫn cần chạy thử để đánh giá hành vi thực tế của chương trình.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-19.pdf",
        "page": 4,
        "label": "Quiz 10.1 · Lập trình và tích hợp mã",
        "question": 10
      },
      "ocr": true,
      "stemVi": "Phát biểu nào sai về việc rà soát mã nguồn (code inspection)?",
      "optionsVi": [
        "Phải thuê người kiểm tra bên ngoài thực hiện code inspection.",
        "Có thể phát hiện lỗi trong lập trình.",
        "Cần có checklist kiểm tra.",
        "Không thể thay thế kiểm thử phần mềm."
      ]
    },
    {
      "id": "quiz-10.2-1",
      "chapter": 7,
      "stem": "How to do \"Think globally, program locally\"?",
      "options": [
        "Make all members as local as possible.",
        "Only allow accessing to attributes through more public accessor functions if required.",
        "Make all members as invisible as possible.",
        "All of the other answers are correct."
      ],
      "answer": 3,
      "explanation": "Hãy hiểu một thay đổi tác động đến toàn hệ thống ra sao, nhưng chỉ cho phép những phần thực sự cần thiết truy cập dữ liệu. Ví dụ, có thể ẩn thuộc tính và cung cấp phương thức đọc khi cần.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-20.pdf",
        "page": 1,
        "label": "Quiz 10.2 · Quy ước lập trình và xử lý ngoại lệ",
        "question": 1
      },
      "ocr": true,
      "stemVi": "Làm thế nào để áp dụng nguyên tắc “Hiểu toàn hệ thống, lập trình trong phạm vi cần thiết” (Think globally, program locally)?",
      "optionsVi": [
        "Giữ phạm vi của mọi thành viên cục bộ nhất có thể.",
        "Chỉ cho phép truy cập thuộc tính qua các hàm accessor công khai khi cần.",
        "Hạn chế mức khả hiện của mọi thành viên tối đa có thể.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-10.2-2",
      "chapter": 7,
      "stem": "What are good practice in handling exceptions?",
      "options": [
        "Catch only those exceptions that you know how to handle.",
        "Don t need to be reasonable about exceptions callers must handle.",
        "All of the other answers are correct.",
        "Substitute the use Of exceptions for issue that will be the subject Of testing."
      ],
      "answer": 0,
      "explanation": "Chỉ bắt ngoại lệ khi có thể xử lý hoặc báo lỗi một cách hữu ích. Nếu chương trình bỏ qua mọi ngoại lệ, nhóm sẽ khó tìm ra nguyên nhân khi xảy ra sự cố.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-20.pdf",
        "page": 1,
        "label": "Quiz 10.2 · Quy ước lập trình và xử lý ngoại lệ",
        "question": 2
      },
      "ocr": true,
      "stemVi": "Thực hành nào tốt khi xử lý ngoại lệ?",
      "optionsVi": [
        "Chỉ bắt những ngoại lệ mà bạn biết cách xử lý.",
        "Không cần cân nhắc hợp lý về các ngoại lệ mà bên gọi phải xử lý.",
        "Tất cả các phương án khác đều đúng.",
        "Dùng ngoại lệ thay cho những vấn đề sẽ được kiểm thử."
      ]
    },
    {
      "id": "quiz-10.2-3",
      "chapter": 7,
      "stem": "In the Java programming language, which of the following naming convention is suggested to be used?",
      "options": [
        "All of the other answers are correct.",
        "A variable name starts by a lowercase character and joins initialized words (camelCase), for example 'queryResult",
        "A method name starts by a lowercase character and joins initialized words (camelCase), for example 'getListOfStudent(Course course)",
        "An attribute name starts by an underscore character, for example '_numberOfCredit'."
      ],
      "answer": 0,
      "explanation": "Thông thường tên lớp dùng UpperCamelCase, phương thức và biến dùng lowerCamelCase, hằng dùng UPPER_SNAKE_CASE. Cần nhất quán với quy ước dự án. Quy ước tiền tố gạch dưới cho thuộc tính là lựa chọn của tài liệu hoặc nhóm, không phải quy tắc bắt buộc của ngôn ngữ Java.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-20.pdf",
        "page": 2,
        "label": "Quiz 10.2 · Quy ước lập trình và xử lý ngoại lệ",
        "question": 3
      },
      "ocr": true,
      "stemVi": "Quy ước đặt tên Java nào được đề xuất?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Tên biến bắt đầu bằng chữ thường và nối các từ theo camelCase, ví dụ queryResult.",
        "Tên phương thức bắt đầu bằng chữ thường và nối các từ theo camelCase, ví dụ getListOfStudent(Course course).",
        "Tên thuộc tính bắt đầu bằng dấu gạch dưới, ví dụ _numberOfCredit."
      ]
    },
    {
      "id": "quiz-10.2-4",
      "chapter": 7,
      "stem": "Suppose that we are developing a factorial function (n!) that has no definition for negative input (n<O), which of the following of handling exceptions is reasonable?",
      "options": [
        "Throw an exception about it anyway.",
        "All of the other answers are correct.",
        "Only throw an exception for negative input if it is defined on the function specification.",
        "Print the system standard output a message when n is negative."
      ],
      "answer": 2,
      "explanation": "Hành vi với đầu vào ngoài miền phải được xác định trong hợp đồng hàm. Bổ sung ngoại lệ cần thống nhất với đặc tả và cách bên gọi xử lý đầu vào sai.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-20.pdf",
        "page": 2,
        "label": "Quiz 10.2 · Quy ước lập trình và xử lý ngoại lệ",
        "question": 4
      },
      "ocr": true,
      "stemVi": "Với hàm giai thừa không xác định cho số âm, khi nào xử lý ngoại lệ là hợp lý theo đặc tả?",
      "optionsVi": [
        "Dù thế nào cũng ném ngoại lệ về việc đó.",
        "Tất cả các phương án khác đều đúng.",
        "Chỉ ném ngoại lệ khi đầu vào âm nếu đặc tả hàm đã quy định.",
        "In thông báo ra đầu ra chuẩn của hệ thống khi n âm."
      ]
    },
    {
      "id": "quiz-10.2-5",
      "chapter": 7,
      "stem": "How to do \"Enforce intentions\"?",
      "options": [
        "All of the other answers are correct.",
        "Use qualifiers such as final and abstract etc. to enforce intentions.",
        "If your code is intended to be used in particular ways only, write it so that the code cannot be used in any other way.",
        "If a member is not intended to be used by other functions, enforce this by making it private or protected etc."
      ],
      "answer": 0,
      "explanation": "Ví dụ, nếu giá trị không được thay đổi sau khi khởi tạo, hãy dùng final. Nếu một phương thức chỉ dùng trong lớp, hãy đặt private. Trình biên dịch sẽ giúp phát hiện cách dùng sai.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-20.pdf",
        "page": 2,
        "label": "Quiz 10.2 · Quy ước lập trình và xử lý ngoại lệ",
        "question": 5
      },
      "ocr": true,
      "stemVi": "Làm thế nào để mã nguồn buộc người dùng tuân thủ ý định thiết kế (Enforce intentions)?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Dùng các từ khóa như final, abstract để bắt buộc tuân theo ý định thiết kế.",
        "Nếu mã chỉ được dùng theo những cách nhất định, hãy viết để không thể dùng theo cách khác.",
        "Dùng private, protected hoặc mức truy cập phù hợp để giới hạn những nơi được phép sử dụng một thành viên."
      ]
    },
    {
      "id": "quiz-10.2-6",
      "chapter": 7,
      "stem": "Which of the following is acceptable in initializing attributes of a class?",
      "options": [
        "No need to initialize when most of the programming languages initialize attribute automatically.",
        "Always initialize attributes",
        "Only initialize object (of a class) attributes.",
        "All of the other answers acceptable."
      ],
      "answer": 1,
      "explanation": "Khởi tạo thuộc tính ngay từ đầu giúp đối tượng có trạng thái hợp lệ. Ví dụ, giỏ hàng mới có thể bắt đầu với danh sách sản phẩm rỗng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-20.pdf",
        "page": 3,
        "label": "Quiz 10.2 · Quy ước lập trình và xử lý ngoại lệ",
        "question": 6
      },
      "ocr": true,
      "stemVi": "Cách khởi tạo thuộc tính nào được chấp nhận?",
      "optionsVi": [
        "Không cần khởi tạo vì hầu hết ngôn ngữ lập trình tự động khởi tạo thuộc tính.",
        "Luôn khởi tạo thuộc tính.",
        "Chỉ khởi tạo thuộc tính đối tượng của lớp.",
        "Tất cả phương án còn lại đều chấp nhận được."
      ]
    },
    {
      "id": "quiz-10.2-7",
      "chapter": 7,
      "stem": "Which of the following is correct in implementation?",
      "options": [
        "All Of the Other answers are correct.",
        "JavaDoc tags are only in comments and have to be counted in the number of lines of code (LOC of a program.",
        "Using JavaDoc tags (such as @return, @see, in commenting the code is a very good way in generating technical document about classes and their methods using JavaDoc tool.",
        "JavaDoc tags are user defined tags as long as they are preceded by '@' (for example, a user may use '@facebook' as a new JavaDoc tag)"
      ],
      "answer": 2,
      "explanation": "Các thẻ JavaDoc như @param, @return và @see được công cụ dùng để sinh tài liệu API từ chú thích có cấu trúc, giúp mô tả lớp và phương thức nhất quán.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-20.pdf",
        "page": 3,
        "label": "Quiz 10.2 · Quy ước lập trình và xử lý ngoại lệ",
        "question": 7
      },
      "ocr": true,
      "stemVi": "Phát biểu nào đúng về JavaDoc?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Các thẻ JavaDoc chỉ nằm trong chú thích và phải được tính vào số dòng mã LOC của chương trình.",
        "Dùng các thẻ JavaDoc như @return, @see trong chú thích là cách tốt để sinh tài liệu kỹ thuật về lớp và phương thức bằng công cụ JavaDoc.",
        "Người dùng được tự định nghĩa thẻ JavaDoc miễn có dấu @ ở trước, ví dụ dùng @facebook làm thẻ JavaDoc mới."
      ]
    },
    {
      "id": "quiz-10.2-8",
      "chapter": 7,
      "stem": "Suppose that we are developing a class of common attributes of the software, which of the followings is acceptable?",
      "options": [
        "Make all members visible.",
        "Make all members statics.",
        "All of the other answers are correct.",
        "Make all members invisible and provide public accessor functions to them."
      ],
      "answer": 3,
      "explanation": "Ẩn trạng thái nội bộ và cung cấp hàm truy cập phù hợp giúp kiểm soát thay đổi. Chỉ mở những thao tác thực sự cần thiết, tránh tự động tạo setter cho mọi thuộc tính.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-20.pdf",
        "page": 3,
        "label": "Quiz 10.2 · Quy ước lập trình và xử lý ngoại lệ",
        "question": 8
      },
      "ocr": true,
      "stemVi": "Với lớp giữ thuộc tính chung, phương án đóng gói nào phù hợp?",
      "optionsVi": [
        "Cho phép truy cập mọi thành viên.",
        "Đặt mọi thành viên là static.",
        "Tất cả các phương án khác đều đúng.",
        "Ẩn mọi thành viên và cung cấp các hàm accessor public để truy cập chúng."
      ]
    },
    {
      "id": "quiz-10.2-9",
      "chapter": 7,
      "stem": "Suppose that we are creating a class that have a method to collect data from all workstations, which of the followings is a good name of the method?",
      "options": [
        "collectDataFromWorkstation",
        "collectingDataFromWorkstation.",
        "Collecting DataFromWorkstation.",
        "All from the other answers are excellent names."
      ],
      "answer": 0,
      "explanation": "Tên phương thức thường bắt đầu bằng động từ và viết theo kiểu lowerCamelCase. Trong collectDataFromWorkstation, từ collect cho biết hành động là thu thập dữ liệu.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-20.pdf",
        "page": 4,
        "label": "Quiz 10.2 · Quy ước lập trình và xử lý ngoại lệ",
        "question": 9
      },
      "ocr": true,
      "stemVi": "Tên nào phù hợp cho phương thức thu thập dữ liệu từ các máy trạm?",
      "optionsVi": [
        "collectDataFromWorkstation",
        "collectingDataFromWorkstation.",
        "Collecting DataFromWorkstation.",
        "Tất cả tên trong các phương án còn lại đều rất tốt."
      ]
    },
    {
      "id": "quiz-10.2-10",
      "chapter": 7,
      "stem": "What are benefits of early code integration?",
      "options": [
        "Build and integrate modules after modules that use them.",
        "Exercising key risky parts of the application as early as possible",
        "All Of the Other answers are correct.",
        "Make the full version early to the customer."
      ],
      "answer": 1,
      "explanation": "Tích hợp sớm cho phép kiểm tra các phần tương tác và rủi ro chính khi chi phí sửa còn thấp, thay vì chờ từng mô-đun hoàn thiện rồi mới ghép.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-20.pdf",
        "page": 4,
        "label": "Quiz 10.2 · Quy ước lập trình và xử lý ngoại lệ",
        "question": 10
      },
      "ocr": true,
      "stemVi": "Lợi ích của việc tích hợp mã sớm là gì?",
      "optionsVi": [
        "Xây dựng và tích hợp các mô-đun sau các mô-đun sử dụng chúng.",
        "Đưa các phần rủi ro chủ chốt của ứng dụng vào hoạt động sớm nhất có thể.",
        "Tất cả các phương án khác đều đúng.",
        "Sớm làm phiên bản đầy đủ cho khách hàng."
      ]
    },
    {
      "id": "quiz-11.1-1",
      "chapter": 9,
      "stem": "Stages in software evolution and servicing are",
      "options": [
        "Requirement Receive, Development, Maintenance.",
        "Development, Evolution, Service, Phase-out (Retirement).",
        "Analysis, Design, Implement, Test, Deliver.",
        "Requirement Receive, Analysis and Design, Development, Deliver, Maintenance."
      ],
      "answer": 1,
      "explanation": "Ban đầu, nhóm xây dựng hệ thống rồi tiếp tục phát triển tính năng. Khi hệ thống đã cũ, nhóm chỉ sửa những lỗi cần thiết (servicing). Cuối cùng, hệ thống được thay thế hoặc ngừng sử dụng dần (phase-out).",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-21.pdf",
        "page": 1,
        "label": "Quiz 11.1 · Kiểm thử và bảo trì",
        "question": 1
      },
      "ocr": true,
      "stemVi": "Theo mô hình tiến hóa phần mềm, một hệ thống trải qua những giai đoạn nào?",
      "optionsVi": [
        "Tiếp nhận yêu cầu, phát triển, bảo trì.",
        "Phát triển ban đầu, tiến hóa, bảo trì hạn chế và ngừng sử dụng dần.",
        "Phân tích, thiết kế, hiện thực, kiểm thử, bàn giao.",
        "Tiếp nhận yêu cầu, phân tích và thiết kế, phát triển, bàn giao, bảo trì."
      ]
    },
    {
      "id": "quiz-11.1-2",
      "chapter": 8,
      "stem": "Which Of the following is correct in requirement testing?",
      "options": [
        "Project managers test before release the software.",
        "All Of the Other answers are correct",
        "Examining each requirement and develop a test or tests for it.",
        "Customers test for they requirements."
      ],
      "answer": 2,
      "explanation": "Với mỗi yêu cầu, nhóm xây dựng một hoặc nhiều ca kiểm thử. Việc ghi lại ca kiểm thử nào tương ứng với yêu cầu nào giúp phát hiện các yêu cầu còn bị bỏ sót.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-21.pdf",
        "page": 1,
        "label": "Quiz 11.1 · Kiểm thử và bảo trì",
        "question": 2
      },
      "ocr": true,
      "stemVi": "Phát biểu nào đúng về kiểm thử dựa trên yêu cầu?",
      "optionsVi": [
        "Quản lý dự án kiểm thử trước khi phát hành phần mềm.",
        "Tất cả các phương án khác đều đúng.",
        "Xem xét từng yêu cầu và xây dựng một hoặc nhiều kiểm thử cho yêu cầu đó.",
        "Khách hàng kiểm thử các yêu cầu của họ."
      ]
    },
    {
      "id": "quiz-11.1-3",
      "chapter": 8,
      "stem": "Which of the followings are types of system test?",
      "options": [
        "Security, Usability, Performance, Install-ability.",
        "Security, Usability, Performance, Electric Power Consumption.",
        "Bug, Usability, Performance, Compatibility.",
        "All of the other answers are correct"
      ],
      "answer": 0,
      "explanation": "Kiểm thử hệ thống có thể đánh giá tính bảo mật, mức độ dễ sử dụng, hiệu năng và khả năng cài đặt. Hãy chọn loại kiểm thử phù hợp với yêu cầu và rủi ro của hệ thống.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-21.pdf",
        "page": 2,
        "label": "Quiz 11.1 · Kiểm thử và bảo trì",
        "question": 3
      },
      "ocr": true,
      "stemVi": "Những loại kiểm thử nào thuộc kiểm thử hệ thống?",
      "optionsVi": [
        "Bảo mật, tính dễ sử dụng, hiệu năng, khả năng cài đặt.",
        "Bảo mật, tính dễ sử dụng, hiệu năng, mức tiêu thụ điện năng.",
        "Lỗi, tính dễ sử dụng, hiệu năng, tính tương thích.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-11.1-4",
      "chapter": 8,
      "stem": "Which of the following is correct?",
      "options": [
        "All Of the Other answers are correct.",
        "Software testing can only be started after the software development period.",
        "Software testing guarantees that all defects/errors will be found.",
        "Software testing can only confirm the defects/errors but cannot confirm the absent of them."
      ],
      "answer": 3,
      "explanation": "Một ca kiểm thử thất bại có thể cho thấy phần mềm có lỗi. Nếu mọi ca kiểm thử đều đạt, ta chỉ biết phần mềm đã vượt qua các tình huống được thử. Những tình huống khác vẫn có thể gây lỗi.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-21.pdf",
        "page": 2,
        "label": "Quiz 11.1 · Kiểm thử và bảo trì",
        "question": 4
      },
      "ocr": true,
      "stemVi": "Kiểm thử phần mềm có thể kết luận điều gì?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Chỉ có thể bắt đầu kiểm thử sau giai đoạn phát triển phần mềm.",
        "Kiểm thử bảo đảm tìm được tất cả lỗi.",
        "Kiểm thử chỉ có thể xác nhận sự hiện diện của lỗi, không thể xác nhận hoàn toàn không có lỗi."
      ]
    },
    {
      "id": "quiz-11.1-5",
      "chapter": 9,
      "stem": "The re engineering",
      "options": [
        "is for re-structuring/re programming parts or all of a software/system without changing its functionalities.",
        "can use the reverse engineering techniques in re structuring and re-documenting for a better performance in maintenance.",
        "All that of the other answers.",
        "is for a situation when the maintenance is performed regularly in parts or all of a software/system."
      ],
      "answer": 2,
      "explanation": "Tái kỹ nghệ giúp cải thiện cấu trúc và khả năng bảo trì của hệ thống cũ trong khi vẫn giữ các chức năng cần thiết. Nhóm có thể phân tích ngược để hiểu hệ thống và lập lại tài liệu.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-21.pdf",
        "page": 2,
        "label": "Quiz 11.1 · Kiểm thử và bảo trì",
        "question": 5
      },
      "ocr": true,
      "stemVi": "Tái công nghệ phần mềm nhằm mục đích gì?",
      "optionsVi": [
        "Nhằm tái cấu trúc hoặc lập trình lại một phần hay toàn bộ phần mềm, hệ thống mà không đổi chức năng.",
        "Có thể dùng kỹ thuật reverse engineering trong tái cấu trúc và viết lại tài liệu để bảo trì hiệu quả hơn.",
        "Tất cả các phương án khác đều đúng.",
        "Dành cho trường hợp việc bảo trì được thực hiện thường xuyên trên một phần hoặc toàn bộ phần mềm, hệ thống."
      ]
    },
    {
      "id": "quiz-11.1-6",
      "chapter": 9,
      "stem": "Re-engineering activities include",
      "options": [
        "Convert the software binary code to another binary language.",
        "Source code/Data re-structuring.",
        "Source code analysis for creating another software.",
        "All activities from the other answers."
      ],
      "answer": 1,
      "explanation": "Tái cấu trúc mã nguồn và dữ liệu là các hoạt động tiêu biểu. Re-engineering thường nhằm làm hệ thống dễ bảo trì hơn, không chỉ chuyển tệp thực thi sang nền tảng khác.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-21.pdf",
        "page": 3,
        "label": "Quiz 11.1 · Kiểm thử và bảo trì",
        "question": 6
      },
      "ocr": true,
      "stemVi": "Hoạt động nào thuộc quá trình tái công nghệ phần mềm (re-engineering)?",
      "optionsVi": [
        "Chuyển mã nhị phân của phần mềm sang một ngôn ngữ nhị phân khác.",
        "Tái cấu trúc mã nguồn hoặc dữ liệu.",
        "Phân tích mã nguồn để tạo một phần mềm khác.",
        "Tất cả hoạt động trong các phương án còn lại."
      ]
    },
    {
      "id": "quiz-11.1-7",
      "chapter": 9,
      "stem": "Which of the following is not a legacy system category?",
      "options": [
        "Low quality, low business value; Low quality, high business value.",
        "Low quality, low quantity; High quality, high quantity.",
        "High quality, low business value; High quality, high business value."
      ],
      "answer": 1,
      "explanation": "Hai tiêu chí cần xét là chất lượng kỹ thuật và giá trị đối với hoạt động của tổ chức. Số lượng nhiều hay ít không cho biết hệ thống còn hữu ích đến đâu.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-21.pdf",
        "page": 3,
        "label": "Quiz 11.1 · Kiểm thử và bảo trì",
        "question": 7
      },
      "ocr": true,
      "stemVi": "Cách phân loại nào không phù hợp khi đánh giá hệ thống cũ (legacy system)?",
      "optionsVi": [
        "Chất lượng thấp, giá trị kinh doanh thấp và chất lượng thấp, giá trị kinh doanh cao.",
        "Chất lượng thấp, số lượng thấp và chất lượng cao, số lượng cao.",
        "Chất lượng cao, giá trị kinh doanh thấp và chất lượng cao, giá trị kinh doanh cao."
      ]
    },
    {
      "id": "quiz-11.1-8",
      "chapter": 9,
      "stem": "Which step in the evolution process is the most important step?",
      "options": [
        "Release a new version because we need to convince the customer.",
        "Fault repair when it helps fixing the fault.",
        "Impact analysis when it helps in pointing out things that need to be changed/upgraded for a new requirement.",
        "\"Requirement receiving\" when it helps to discover new requirements (including new functionalities/fixing)."
      ],
      "answer": 2,
      "explanation": "Phân tích tác động giúp xác định những thành phần, dữ liệu, giao diện và ca kiểm thử nào sẽ bị ảnh hưởng. Từ đó, nhóm ước lượng được chi phí và rủi ro trước khi sửa.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-21.pdf",
        "page": 3,
        "label": "Quiz 11.1 · Kiểm thử và bảo trì",
        "question": 8
      },
      "ocr": true,
      "stemVi": "Theo đề, bước nào quan trọng nhất khi điều chỉnh phần mềm để đáp ứng yêu cầu mới?",
      "optionsVi": [
        "Phát hành phiên bản mới vì cần thuyết phục khách hàng.",
        "Sửa lỗi vì bước này khắc phục những lỗi đã phát hiện.",
        "Phân tích tác động vì bước này chỉ ra những phần cần thay đổi hoặc nâng cấp.",
        "Tiếp nhận yêu cầu vì bước này giúp phát hiện nhu cầu bổ sung tính năng hoặc sửa lỗi."
      ]
    },
    {
      "id": "quiz-11.1-9",
      "chapter": 8,
      "stem": "The testing activities are",
      "options": [
        "Unit testing, integration testing and user interface testing.",
        "All of the other answers are correct.",
        "Development testing, release testing and user/accepting testing",
        "Compatible testing, installation testing, and performance testing."
      ],
      "answer": 1,
      "explanation": "Có thể kiểm thử từng đơn vị, kiểm thử tích hợp hoặc kiểm thử toàn hệ thống. Trước khi đưa vào sử dụng, phần mềm còn có thể trải qua kiểm thử bản phát hành và kiểm thử chấp nhận.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-21.pdf",
        "page": 4,
        "label": "Quiz 11.1 · Kiểm thử và bảo trì",
        "question": 9
      },
      "ocr": true,
      "stemVi": "Những hoạt động nào thuộc kiểm thử phần mềm?",
      "optionsVi": [
        "Kiểm thử đơn vị, kiểm thử tích hợp và kiểm thử giao diện người dùng.",
        "Tất cả các phương án khác đều đúng.",
        "Kiểm thử trong phát triển, kiểm thử phát hành và kiểm thử người dùng hoặc chấp nhận.",
        "Kiểm thử tương thích, kiểm thử cài đặt và kiểm thử hiệu năng."
      ]
    },
    {
      "id": "quiz-11.1-10",
      "chapter": 8,
      "stem": "In black-box testing method,",
      "options": [
        "In many circumstances, the testing environment should be prepared before the test.",
        "All of the other answers are correct.",
        "The internal structure/design/implementation of the item being tested is not known to the tester.",
        "The tester executes the test item with some inputs and compare the outputs with expected results."
      ],
      "answer": 1,
      "explanation": "Với kiểm thử hộp đen, người kiểm thử chọn đầu vào dựa trên đặc tả và so sánh kết quả thực tế với kết quả mong đợi. Họ không cần đọc mã nguồn để thiết kế ca kiểm thử.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-21.pdf",
        "page": 4,
        "label": "Quiz 11.1 · Kiểm thử và bảo trì",
        "question": 10
      },
      "ocr": true,
      "stemVi": "Các nhận định nào đúng về kiểm thử hộp đen?",
      "optionsVi": [
        "Trong nhiều trường hợp, cần chuẩn bị môi trường kiểm thử trước khi kiểm thử.",
        "Tất cả các phương án khác đều đúng.",
        "Người kiểm thử không biết cấu trúc, thiết kế hoặc hiện thực bên trong của đối tượng được kiểm thử.",
        "Người kiểm thử chạy đối tượng cần thử với một số đầu vào rồi so sánh đầu ra với kết quả mong đợi."
      ]
    },
    {
      "id": "quiz-11.2-1",
      "chapter": 8,
      "stem": "In black-box testing method,",
      "options": [
        "When a test-case confirms a defect/error, there is no guarantee Of determining the caused piece Of code.",
        "All of the other answers are correct.",
        "In some circumstance, it is very hard to predict the output Of executing the under-tested software/unit.",
        "One needs test-cases in the three input areas: outside, inside and on the boundary."
      ],
      "answer": 1,
      "explanation": "Cần có căn cứ để xác định kết quả đúng. Nên thử dữ liệu hợp lệ, dữ liệu ngoài miền cho phép và giá trị ở biên. Khi kết quả sai, người kiểm thử có thể chưa biết đoạn mã nào gây lỗi.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-22.pdf",
        "page": 1,
        "label": "Quiz 11.2 · Tình huống kiểm thử và cải tiến phần mềm",
        "question": 1
      },
      "ocr": true,
      "stemVi": "Những nhận định nào đúng về kiểm thử hộp đen?",
      "optionsVi": [
        "Khi ca kiểm thử xác nhận có lỗi, không có bảo đảm xác định được đoạn mã gây lỗi.",
        "Tất cả các phương án khác đều đúng.",
        "Trong một số trường hợp, rất khó dự đoán đầu ra khi chạy phần mềm hoặc đơn vị đang kiểm thử.",
        "Cần có ca kiểm thử ở ba vùng đầu vào, bên ngoài, bên trong và trên biên."
      ]
    },
    {
      "id": "quiz-11.2-2",
      "chapter": 8,
      "stem": "For the requirement testing, which testing method should be used?",
      "options": [
        "Black-box: generate the test-cases for all situations and test again the system without knowledge about the internal structure of the software.",
        "White-box: need to know the internal structure of the software before testing the requirement.",
        "All Of the Other answers are correct.",
        "Black-box or white-box are good, no matter what the requirement is."
      ],
      "answer": 0,
      "explanation": "Kiểm thử hộp đen phù hợp vì yêu cầu thường mô tả hành vi có thể quan sát. Mỗi điều kiện đầu vào và kết quả mong đợi giúp nhóm xây dựng một ca kiểm thử.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-22.pdf",
        "page": 1,
        "label": "Quiz 11.2 · Tình huống kiểm thử và cải tiến phần mềm",
        "question": 2
      },
      "ocr": true,
      "stemVi": "Nên dùng cách kiểm thử nào cho kiểm thử dựa trên yêu cầu?",
      "optionsVi": [
        "Hộp đen, tạo ca kiểm thử cho mọi tình huống rồi kiểm thử lại hệ thống mà không biết cấu trúc nội bộ phần mềm.",
        "Hộp trắng, cần biết cấu trúc nội bộ phần mềm trước khi kiểm thử yêu cầu.",
        "Tất cả các phương án khác đều đúng.",
        "Hộp đen hoặc hộp trắng đều phù hợp, bất kể yêu cầu là gì."
      ]
    },
    {
      "id": "quiz-11.2-3",
      "chapter": 8,
      "stem": "In which of the following case, the white-box testing approach cannot reach 100% decision coverage?",
      "options": [
        "A piece of code that has a loop/recursion.",
        "A piece of code that has many functions/methods.",
        "A piece of code that has only sequential statements.",
        "A piece of code that has many branches (if then else, for example)."
      ],
      "answer": null,
      "explanation": "Quiz gốc chọn vòng lặp hoặc đệ quy. Tuy nhiên, ta vẫn có thể thử cả hai kết quả đúng và sai của điều kiện lặp. Bao phủ mọi kết quả của quyết định khác với đi qua mọi đường thực thi có thể có.",
      "answerOrigin": "source-disputed",
      "source": {
        "path": "Quiz-22.pdf",
        "page": 2,
        "label": "Quiz 11.2 · Tình huống kiểm thử và cải tiến phần mềm",
        "question": 3
      },
      "ocr": true,
      "sourceAnswer": 0,
      "stemVi": "Trong trường hợp nào kiểm thử hộp trắng không thể đạt độ bao phủ quyết định (decision coverage) 100%?",
      "optionsVi": [
        "Đoạn mã có vòng lặp hoặc đệ quy.",
        "Đoạn mã có nhiều hàm hoặc phương thức.",
        "Đoạn mã chỉ có các câu lệnh tuần tự.",
        "Đoạn mã có nhiều nhánh, ví dụ if–then–else."
      ]
    },
    {
      "id": "quiz-11.2-4",
      "chapter": 9,
      "stem": "What do we do in impact analysis?",
      "options": [
        "Fault repair for fixing the fault.",
        "Pointing out things that need to be changed/upgraded for a new requirement.",
        "All of that of the other answers.",
        "Release a new version to convince the customer."
      ],
      "answer": 1,
      "explanation": "Nhóm tìm những phần cần sửa và cả những phần có thể bị ảnh hưởng gián tiếp, chẳng hạn giao diện, dữ liệu và các ca kiểm thử.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-22.pdf",
        "page": 2,
        "label": "Quiz 11.2 · Tình huống kiểm thử và cải tiến phần mềm",
        "question": 4
      },
      "ocr": true,
      "stemVi": "Phân tích tác động (impact analysis) giúp nhóm xác định điều gì?",
      "optionsVi": [
        "Sửa lỗi để khắc phục lỗi.",
        "Chỉ ra những gì cần thay đổi hoặc nâng cấp cho một yêu cầu mới.",
        "Tất cả các phương án khác đều đúng.",
        "Phát hành phiên bản mới để thuyết phục khách hàng."
      ]
    },
    {
      "id": "quiz-11.2-5",
      "chapter": 9,
      "stem": "What do we do in re engineering?",
      "options": [
        "All of that of the other answers.",
        "Re structuring or re-writing part or all of a legacy system without changing its functionality.",
        "Reduce the size of the system.",
        "Adding effort to make system has more functionality."
      ],
      "answer": 1,
      "explanation": "Tái kỹ nghệ có thể tái cấu trúc hoặc viết lại một phần hệ thống cũ để cải thiện khả năng bảo trì trong khi giữ chức năng theo phạm vi đã thống nhất.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-22.pdf",
        "page": 2,
        "label": "Quiz 11.2 · Tình huống kiểm thử và cải tiến phần mềm",
        "question": 5
      },
      "ocr": true,
      "stemVi": "Tái công nghệ phần mềm (re-engineering) gồm những công việc gì?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Tái cấu trúc hoặc viết lại một phần hay toàn bộ hệ thống kế thừa mà không đổi chức năng.",
        "Giảm kích thước hệ thống.",
        "Bổ sung công sức để hệ thống có nhiều chức năng hơn."
      ]
    },
    {
      "id": "quiz-11.2-6",
      "chapter": 8,
      "stem": "For a legacy system with low quality and totally have no business value,",
      "options": [
        "simply replace it by another higher quality software even though the new software has less functionalities.",
        "keep it for future requirements, if any.",
        "Any of the other answers.",
        "remove it completely."
      ],
      "answer": 3,
      "explanation": "Khi cả chất lượng và giá trị nghiệp vụ đều thấp, loại bỏ hệ thống là lựa chọn đáng xem xét. Vẫn cần xử lý lưu trữ dữ liệu và phụ thuộc trước khi ngừng vận hành.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-22.pdf",
        "page": 3,
        "label": "Quiz 11.2 · Tình huống kiểm thử và cải tiến phần mềm",
        "question": 6
      },
      "ocr": true,
      "stemVi": "Nên làm gì với một hệ thống cũ có chất lượng thấp và không còn mang lại giá trị cho tổ chức?",
      "optionsVi": [
        "Đơn giản thay bằng phần mềm khác có chất lượng cao hơn, dù phần mềm mới có ít chức năng hơn.",
        "Giữ lại cho các yêu cầu trong tương lai, nếu có.",
        "Bất kỳ phương án nào còn lại.",
        "Loại bỏ hoàn toàn."
      ]
    },
    {
      "id": "quiz-11.2-7",
      "chapter": 9,
      "stem": "For the function welcomeNew(String firstName, String lastName, int age, String gender, String occupation, String city) to print a welcome message to a new employee, what do we do when refactoring?",
      "options": [
        "Duplicate code to print also a welcome back message to an employee after vacation.",
        "All of that of the other answers.",
        "Make a new class Person consists of firstName, lastName, age, gender, occupation, and city; then change the function into welcomeNew(Person newEmployee).",
        "Reduce as welcomeNew(String fullName) for short message."
      ],
      "answer": 2,
      "explanation": "Các tham số đều mô tả một người. Gom chúng vào đối tượng Person giúp rút gọn lời gọi thành welcomeNew(newEmployee). Kỹ thuật này có tên là Introduce Parameter Object.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-22.pdf",
        "page": 3,
        "label": "Quiz 11.2 · Tình huống kiểm thử và cải tiến phần mềm",
        "question": 7
      },
      "ocr": true,
      "stemVi": "Hàm welcomeNew(firstName, lastName, age, gender, occupation, city) in lời chào nhân viên mới. Nên tái cấu trúc hàm thế nào để lời gọi ngắn gọn hơn mà vẫn giữ nguyên hành vi?",
      "optionsVi": [
        "Sao chép mã để cũng in lời chào mừng nhân viên trở lại sau kỳ nghỉ.",
        "Tất cả các phương án khác đều đúng.",
        "Tạo lớp Person mới gồm firstName, lastName, age, gender, occupation, city, sau đó đổi hàm thành welcomeNew(Person newEmployee).",
        "Rút gọn thành welcomeNew(String fullName) để có thông điệp ngắn."
      ]
    },
    {
      "id": "quiz-11.2-8",
      "chapter": 8,
      "stem": "When would we stop the testing period?",
      "options": [
        "Reach the end of testing period.",
        "Reach the stoping criteria, for example at 95% statement coverage or 99% defects have been discovered.",
        "All of the other answers are correct, depended on the testing strategy.",
        "100% of test-cases has been tested."
      ],
      "answer": 2,
      "explanation": "Điều kiện dừng phụ thuộc chiến lược như thời hạn, mức bao phủ hay tiêu chí lỗi. Đạt một tiêu chí không tự bảo đảm hệ thống không lỗi, cần cân nhắc rủi ro còn lại.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-22.pdf",
        "page": 3,
        "label": "Quiz 11.2 · Tình huống kiểm thử và cải tiến phần mềm",
        "question": 8
      },
      "ocr": true,
      "stemVi": "Khi nào có thể dừng giai đoạn kiểm thử?",
      "optionsVi": [
        "Hết khoảng thời gian dành cho kiểm thử.",
        "Đạt tiêu chí dừng, ví dụ bao phủ 95% câu lệnh hoặc đã phát hiện 99% lỗi.",
        "Tất cả phương án còn lại đều đúng, tùy chiến lược kiểm thử.",
        "Đã chạy 100% ca kiểm thử."
      ]
    },
    {
      "id": "quiz-11.2-9",
      "chapter": 9,
      "stem": "When to do refactoring?",
      "options": [
        "All of that of the other answers.",
        "Long methods.",
        "Data clumping: a group of data (parameters, variables) is used multiply can be replaced by an object consists of all the data.",
        "Duplicate code."
      ],
      "answer": 0,
      "explanation": "Có thể tái cấu trúc khi thấy cách làm mã rõ hơn hoặc dễ sửa hơn. Hãy chạy lại các ca kiểm thử để xác nhận hành vi của phần mềm vẫn như trước.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-22.pdf",
        "page": 4,
        "label": "Quiz 11.2 · Tình huống kiểm thử và cải tiến phần mềm",
        "question": 9
      },
      "ocr": true,
      "stemVi": "Khi nào nên tái cấu trúc mã (refactoring)?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Phương thức quá dài.",
        "Data clumping, một nhóm dữ liệu như tham số hoặc biến được dùng nhiều lần có thể được thay bằng một đối tượng chứa toàn bộ dữ liệu đó.",
        "Mã bị lặp."
      ]
    },
    {
      "id": "quiz-11.2-10",
      "chapter": 8,
      "stem": "For the following requirement, which test-case(s) should NOT be used to test? \"If a patient is known to be allergic to any particular medication, then prescription of that medication shall result in a warning message being issued to the system user.\"",
      "options": [
        "Prescribe two drugs that the patient is allergic to. Check that two warnings are correctly issued.",
        "All test-cases from the other answers are good.",
        "Set up a doctor who has allergies to a drug. Check that the warning is issued when the doctor give the drug to his/her patients.",
        "Set up a patient record in which allergies to three drugs are recorded. Prescribe all of these drugs separately and check that the correct warning for each drug is issued."
      ],
      "answer": 2,
      "explanation": "Điều kiện cần kiểm tra là bệnh nhân có dị ứng với thuốc được kê hay không. Một ca kiểm thử chỉ ghi nhận dị ứng của bác sĩ sẽ không kiểm tra đúng yêu cầu.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-22.pdf",
        "page": 4,
        "label": "Quiz 11.2 · Tình huống kiểm thử và cải tiến phần mềm",
        "question": 10
      },
      "ocr": true,
      "stemVi": "Hệ thống phải cảnh báo người dùng khi bác sĩ kê một loại thuốc mà hồ sơ ghi nhận bệnh nhân bị dị ứng. Ca kiểm thử nào không phù hợp với yêu cầu này?",
      "optionsVi": [
        "Kê hai thuốc mà bệnh nhân dị ứng, kiểm tra có phát ra đúng hai cảnh báo.",
        "Tất cả ca kiểm thử trong các phương án còn lại đều phù hợp.",
        "Thiết lập một bác sĩ dị ứng với một thuốc, kiểm tra có cảnh báo khi bác sĩ kê thuốc đó cho bệnh nhân.",
        "Thiết lập hồ sơ bệnh nhân dị ứng với ba thuốc, lần lượt kê từng thuốc và kiểm tra cảnh báo đúng cho từng thuốc."
      ]
    },
    {
      "id": "quiz-12-1",
      "chapter": 3,
      "stem": "Extreme programming practices",
      "options": [
        "All Of the Other answers are correct.",
        "(Small release) Releases of the system are frequent and incrementally add functionality to the first release.",
        "(Simple design) Enough design is carried out to meet the current requirements and no more.",
        "(Refactoring) All developers are expected to refactor the code continuously as soon as possible code improvements are found"
      ],
      "answer": 0,
      "explanation": "XP kết hợp phát hành nhỏ, thiết kế đơn giản và refactoring liên tục. Các thực hành hỗ trợ phản hồi sớm và duy trì chất lượng khi thay đổi thường xuyên.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-23.pdf",
        "page": 1,
        "label": "Quiz 12 · Agile, XP và Scrum",
        "question": 1
      },
      "ocr": true,
      "stemVi": "Những thực hành nào thuộc Extreme Programming?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Phát hành nhỏ, thường xuyên phát hành hệ thống và bổ sung dần chức năng vào bản đầu tiên.",
        "Thiết kế đơn giản, chỉ thiết kế đủ đáp ứng yêu cầu hiện tại.",
        "Refactoring, mọi lập trình viên liên tục tái cấu trúc mã ngay khi thấy cơ hội cải thiện."
      ]
    },
    {
      "id": "quiz-12-2",
      "chapter": 3,
      "stem": "Scaling Agile methods?",
      "options": [
        "All of the other answers are correct.",
        "NO, can only be applied to small or medium-sized projects.",
        "Yes, scaling-up is concerned with using agile methods for developing large software systems that cannot be developed by a small team.",
        "Yes, scaling-out is concerned with allows a third-party develop part of the system."
      ],
      "answer": 2,
      "explanation": "Scaling-up là áp dụng Agile cho một hệ thống lớn đến mức một nhóm nhỏ không thể tự phát triển hết. Nhiều nhóm cần phối hợp về kiến trúc, giao diện và phần việc phụ thuộc lẫn nhau.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-23.pdf",
        "page": 1,
        "label": "Quiz 12 · Agile, XP và Scrum",
        "question": 2
      },
      "ocr": true,
      "stemVi": "Có thể mở rộng phạm vi áp dụng Agile không? Nếu có, mở rộng như thế nào?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Không, chỉ có thể áp dụng cho dự án nhỏ hoặc vừa.",
        "Có, scaling-up là dùng phương pháp Agile để phát triển hệ thống lớn mà một nhóm nhỏ không thể tự phát triển.",
        "Có, scaling-out là cho phép bên thứ ba phát triển một phần hệ thống."
      ]
    },
    {
      "id": "quiz-12-3",
      "chapter": 3,
      "stem": "The principles of Agile methods?",
      "options": [
        "Customer involvement - Customers should be closely involved throughout the development process.",
        "People, not process Team members should be left to develop their own ways of working without prescriptive processes.",
        "All of the other answers are correct.",
        "Incremental delivery - The software is developed in increments with the customer specifying the requirements to be included in each increment."
      ],
      "answer": 2,
      "explanation": "Agile nhấn mạnh khách hàng tham gia, giao phần mềm tăng dần và con người có quyền tổ chức cách làm phù hợp. Cần phản hồi thường xuyên để điều chỉnh sản phẩm.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-23.pdf",
        "page": 2,
        "label": "Quiz 12 · Agile, XP và Scrum",
        "question": 3
      },
      "ocr": true,
      "stemVi": "Các nguyên tắc nào phù hợp với phương pháp Agile?",
      "optionsVi": [
        "Khách hàng tham gia, khách hàng cần tham gia chặt chẽ trong suốt quá trình phát triển.",
        "Ưu tiên con người hơn quy trình, các thành viên tự phát triển cách làm việc của mình mà không bị quy trình áp đặt.",
        "Tất cả các phương án khác đều đúng.",
        "Bàn giao tăng dần, phần mềm phát triển theo các increment và khách hàng chỉ định yêu cầu cho mỗi increment."
      ]
    },
    {
      "id": "quiz-12-4",
      "chapter": 3,
      "stem": "Which Of the following is the best answer about Agile methods.",
      "options": [
        "Specification, design and implementation are inter-leaved.",
        "Aim to reduce the delivery time for working software systems.",
        "All of the other answers are correct.",
        "Focus on working code, minimal documentation"
      ],
      "answer": 2,
      "explanation": "Đặc tả, thiết kế và triển khai thường đan xen qua các vòng lặp ngắn. Trọng tâm là phần mềm hoạt động cùng tài liệu vừa đủ cho giao tiếp, vận hành và bảo trì.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-23.pdf",
        "page": 2,
        "label": "Quiz 12 · Agile, XP và Scrum",
        "question": 4
      },
      "ocr": true,
      "stemVi": "Nhận định nào phù hợp nhất về các phương pháp Agile?",
      "optionsVi": [
        "Đặc tả, thiết kế và hiện thực được thực hiện đan xen.",
        "Nhằm rút ngắn thời gian bàn giao hệ thống phần mềm chạy được.",
        "Tất cả các phương án khác đều đúng.",
        "Tập trung vào mã chạy được, tài liệu ở mức tối thiểu."
      ]
    },
    {
      "id": "quiz-12-5",
      "chapter": 3,
      "stem": "A Scrum Sprint cycle",
      "options": [
        "All of the other answers are correct.",
        "During \"sprint\" stage, the team is isolated from the customer and the organization all communications through the 'Scrum master",
        "Is started by select the features and functionality from the product backlog to be developed during the sprint.",
        "Is fixed length, normally 2—4 weeks."
      ],
      "answer": null,
      "explanation": "Sprint có thời lượng cố định. Nhóm chọn công việc từ Product Backlog khi lập kế hoạch. Việc mọi liên lạc với khách hàng đều phải qua Scrum Master là cách mô tả trong tài liệu cũ, không phải quy tắc bắt buộc trong mọi nhóm Scrum.",
      "answerOrigin": "source-disputed",
      "source": {
        "path": "Quiz-23.pdf",
        "page": 2,
        "label": "Quiz 12 · Agile, XP và Scrum",
        "question": 5
      },
      "ocr": true,
      "stemVi": "Theo bài giảng, một Sprint trong Scrum được mô tả như thế nào?",
      "sourceAnswer": 0,
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Trong sprint, nhóm được cách ly khỏi khách hàng và tổ chức, mọi trao đổi đi qua Scrum Master.",
        "Bắt đầu bằng việc chọn tính năng và chức năng từ product backlog để phát triển trong sprint.",
        "Có độ dài cố định, thường 2–4 tuần."
      ]
    },
    {
      "id": "quiz-12-6",
      "chapter": 3,
      "stem": "Extreme programming",
      "options": [
        "All of the other answers are correct.",
        "Increments are delivered to customers every 2 weeks;",
        "New versions may be built several times per day;",
        "All tests must be run for every build and the build is only accepted if tests run successfully."
      ],
      "answer": 0,
      "explanation": "Trong XP, nhóm có thể viết kiểm thử trước, lập trình theo cặp, tích hợp mã thường xuyên và liên tục cải thiện cấu trúc mã. Các cách làm này giúp phát hiện lỗi và nhận phản hồi sớm.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-23.pdf",
        "page": 3,
        "label": "Quiz 12 · Agile, XP và Scrum",
        "question": 6
      },
      "ocr": true,
      "stemVi": "Các nhận định nào về Extreme Programming là đúng?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Bàn giao các increment cho khách hàng hai tuần một lần.",
        "Có thể tạo phiên bản mới nhiều lần mỗi ngày.",
        "Mỗi lần build đều phải chạy tất cả kiểm thử, chỉ chấp nhận build nếu kiểm thử thành công."
      ]
    },
    {
      "id": "quiz-12-7",
      "chapter": 3,
      "stem": "In Scrum",
      "options": [
        "All Of the Other answers are correct.",
        "Transition phase tests and transfers products.",
        "Initial phase establishes the general objectives for the project and design the software architecture.",
        "Construction phase focuses on software development."
      ],
      "answer": 2,
      "explanation": "Slide mô tả giai đoạn đầu thiết lập mục tiêu chung và kiến trúc tổng thể. Trong vận dụng thực tế, chi tiết sản phẩm và kiến trúc tiếp tục được làm rõ qua phản hồi và phát triển.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-23.pdf",
        "page": 3,
        "label": "Quiz 12 · Agile, XP và Scrum",
        "question": 7
      },
      "ocr": true,
      "stemVi": "Giai đoạn ban đầu trong mô tả Scrum của slide nhằm mục đích gì?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Giai đoạn Transition kiểm thử và chuyển giao sản phẩm.",
        "Giai đoạn Initial thiết lập mục tiêu chung của dự án và thiết kế kiến trúc phần mềm.",
        "Giai đoạn Construction tập trung phát triển phần mềm."
      ]
    },
    {
      "id": "quiz-12-8",
      "chapter": 3,
      "stem": "Which Of the following is correct about Agile methods.",
      "options": [
        "System is a series of versions/increments.",
        "Frequent delivery of new versions for evaluation.",
        "Stakeholders involved in version specification and evaluation.",
        "All of the other answers are correct."
      ],
      "answer": 3,
      "explanation": "Agile coi trọng phần mềm hoạt động, cộng tác với khách hàng và khả năng đáp ứng thay đổi. Áp dụng cần xét quy mô, đội ngũ, quy định và mức độ tham gia của khách hàng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-23.pdf",
        "page": 3,
        "label": "Quiz 12 · Agile, XP và Scrum",
        "question": 8
      },
      "ocr": true,
      "stemVi": "Nhận định nào đúng về Agile?",
      "optionsVi": [
        "Hệ thống là một chuỗi phiên bản hoặc increment.",
        "Thường xuyên bàn giao phiên bản mới để đánh giá.",
        "Các stakeholder tham gia đặc tả và đánh giá phiên bản.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-12-9",
      "chapter": 3,
      "stem": "Pair programming",
      "options": [
        "02 developers on the same computer, one as the driver, and the other as the navigator.",
        "Sharing of knowledge during pair programming reduces the overall risks to a project when team members leave",
        "All of the other answers are correct.",
        "Serves as an informal review process as each line of code is looked at by more than 1 person."
      ],
      "answer": 2,
      "explanation": "Hai người cùng làm việc trên một phần việc giúp xem xét mã liên tục, chia sẻ kiến thức và giảm phụ thuộc vào một cá nhân. Cần phối hợp hiệu quả và đổi vai phù hợp.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-23.pdf",
        "page": 4,
        "label": "Quiz 12 · Agile, XP và Scrum",
        "question": 9
      },
      "ocr": true,
      "stemVi": "Lập trình theo cặp (pair programming) có những lợi ích nào?",
      "optionsVi": [
        "Hai lập trình viên làm cùng một máy, một người là driver và một người là navigator.",
        "Chia sẻ tri thức khi lập trình cặp giúp giảm rủi ro chung của dự án khi thành viên rời nhóm.",
        "Tất cả các phương án khác đều đúng.",
        "Đóng vai trò rà soát không chính thức vì mỗi dòng mã có nhiều hơn một người xem."
      ]
    },
    {
      "id": "quiz-12-10",
      "chapter": 3,
      "stem": "Agile method applicability?",
      "options": [
        "All of the other answers are correct.",
        "Small or medium-sized products for big companies.",
        "Big-sized products for big companies.",
        "Small or medium-sized products for sale."
      ],
      "answer": 3,
      "explanation": "Nhóm nhỏ hoặc vừa và khả năng nhận phản hồi sớm thường thuận lợi cho Agile. Các hệ thống lớn cũng có thể dùng Agile với cơ chế phối hợp và quản lý phụ thuộc phù hợp.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-23.pdf",
        "page": 4,
        "label": "Quiz 12 · Agile, XP và Scrum",
        "question": 10
      },
      "ocr": true,
      "stemVi": "Agile thường phù hợp với bối cảnh nào trong các lựa chọn của quiz?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Sản phẩm nhỏ hoặc vừa dành cho công ty lớn.",
        "Sản phẩm lớn dành cho công ty lớn.",
        "Sản phẩm nhỏ hoặc vừa để bán."
      ]
    },
    {
      "id": "quiz-08.1-1",
      "chapter": 7,
      "stem": "Which of the following explanation about software design is acceptable?",
      "options": [
        "All of the other answers are correct.",
        "A detail sequence diagram usually show related classes and their methods",
        "For software that uses database system, each table in the database should be represented by a class and each table column should be represented by one and only one class member/attribute.",
        "Design all classes and class diagram first, and then the other diagrams."
      ],
      "answer": 1,
      "explanation": "Ở mức thiết kế, sơ đồ tuần tự cho thấy những đối tượng nào tham gia và những phương thức nào được gọi. Nhóm có thể dùng thông tin này để đối chiếu và bổ sung sơ đồ lớp.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-15.pdf",
        "page": 1,
        "label": "Quiz 08.1 · Nguyên tắc thiết kế phần mềm",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Cách giải thích nào về thiết kế phần mềm là phù hợp?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Sơ đồ tuần tự chi tiết thường thể hiện các lớp liên quan và phương thức của chúng.",
        "Với phần mềm dùng cơ sở dữ liệu, mỗi bảng cần được biểu diễn bằng một lớp, mỗi cột được biểu diễn bằng đúng một thành viên hoặc thuộc tính của lớp.",
        "Thiết kế tất cả lớp và sơ đồ lớp trước, sau đó mới thiết kế các sơ đồ khác."
      ]
    },
    {
      "id": "quiz-08.1-2",
      "chapter": 7,
      "stem": "The design models _____ .",
      "options": [
        "show the objects and object classes and relationships between these entities",
        "have to be abstract to show the relationships between entities and the system requirements; and have to include enough detail for programmers to make implementation decisions.",
        "All of the other answers are correct.",
        "consist of static models representing static structure, and dynamic models representing dynamic interactions between objects."
      ],
      "answer": 2,
      "explanation": "Mô hình thiết kế cần liên hệ được với yêu cầu, chứa đủ chi tiết để lập trình và bao gồm cả cấu trúc tĩnh lẫn tương tác động.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-15.pdf",
        "page": 1,
        "label": "Quiz 08.1 · Nguyên tắc thiết kế phần mềm",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Các mô hình thiết kế cần đáp ứng điều gì?",
      "optionsVi": [
        "Thể hiện đối tượng, lớp đối tượng và quan hệ giữa chúng.",
        "Cần đủ trừu tượng để thể hiện quan hệ giữa các thực thể và yêu cầu hệ thống, đồng thời đủ chi tiết để lập trình viên quyết định cách hiện thực.",
        "Tất cả các phương án khác đều đúng.",
        "Gồm mô hình tĩnh thể hiện cấu trúc tĩnh và mô hình động thể hiện tương tác động giữa các đối tượng."
      ]
    },
    {
      "id": "quiz-08.1-3",
      "chapter": 7,
      "stem": "Which of the following is INCORRECT?",
      "options": [
        "A software design has to have all sequence diagrams, collaboration diagrams, activity diagrams, state-chart diagrams and use-case diagram.",
        "It is possible to convert a sequence diagram to a collaboration diagram (without any more information).",
        "Activity diagram represents activities of the system.",
        "Classes are necessary in object-oriented software design."
      ],
      "answer": 0,
      "explanation": "Không có yêu cầu mọi thiết kế phải có đầy đủ tất cả loại sơ đồ UML. Chọn sơ đồ theo khía cạnh cần làm rõ và độ phức tạp của hệ thống.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-15.pdf",
        "page": 2,
        "label": "Quiz 08.1 · Nguyên tắc thiết kế phần mềm",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Phát biểu nào về thiết kế sau đây không đúng?",
      "optionsVi": [
        "Một thiết kế phần mềm phải có đầy đủ sơ đồ tuần tự, cộng tác, hoạt động, trạng thái và use case.",
        "Có thể chuyển sơ đồ tuần tự thành sơ đồ cộng tác mà không cần thêm thông tin.",
        "Sơ đồ hoạt động biểu diễn các hoạt động của hệ thống.",
        "Lớp là thành phần cần thiết trong thiết kế phần mềm hướng đối tượng."
      ]
    },
    {
      "id": "quiz-08.1-4",
      "chapter": 7,
      "stem": "Which of the following opinion about software design is acceptable?",
      "options": [
        "Software design = software architecture design.",
        "When we use the best software design tool, we do not need to program because the best tool will generate the source code automatically.",
        "None of the other answers is acceptable .",
        "Detail design is not required when the programmers know how to build the software."
      ],
      "answer": 2,
      "explanation": "Thiết kế bao gồm cả kiến trúc tổng thể và cách triển khai từng thành phần. Công cụ có thể tạo một phần mã, nhưng nhóm phát triển vẫn phải đưa ra quyết định thiết kế và kiểm tra kết quả.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-15.pdf",
        "page": 2,
        "label": "Quiz 08.1 · Nguyên tắc thiết kế phần mềm",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Quan điểm nào về thiết kế phần mềm là phù hợp?",
      "optionsVi": [
        "Thiết kế phần mềm đồng nghĩa với thiết kế kiến trúc phần mềm.",
        "Khi dùng công cụ thiết kế tốt nhất, không cần lập trình vì công cụ sẽ tự sinh mã nguồn.",
        "Không có phương án nào còn lại chấp nhận được.",
        "Không cần thiết kế chi tiết khi lập trình viên đã biết cách xây dựng phần mềm."
      ]
    },
    {
      "id": "quiz-08.1-5",
      "chapter": 7,
      "stem": "Which of the following is the best opinion on software design?",
      "options": [
        "The software designers do not need to care about implementing when they design the software.",
        "Designing module/component interface is a part of software design.",
        "Architectural design is not a part of software design.",
        "Designing classes and their methods is responsible only by the requirement analyst."
      ],
      "answer": 1,
      "explanation": "Đặc tả giao diện mô-đun là một phần của thiết kế. Nó xác định dịch vụ, tham số, kết quả và điều kiện tương tác để các thành phần phát triển độc lập.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-15.pdf",
        "page": 3,
        "label": "Quiz 08.1 · Nguyên tắc thiết kế phần mềm",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Quan điểm nào về phạm vi thiết kế phần mềm là đúng nhất?",
      "optionsVi": [
        "Người thiết kế không cần quan tâm đến việc hiện thực khi thiết kế phần mềm.",
        "Thiết kế giao diện của mô-đun hoặc thành phần là một phần của thiết kế phần mềm.",
        "Thiết kế kiến trúc không thuộc thiết kế phần mềm.",
        "Thiết kế lớp và phương thức chỉ là trách nhiệm của người phân tích yêu cầu."
      ]
    },
    {
      "id": "quiz-08.1-6",
      "chapter": 7,
      "stem": "For design models, which of the following explanation is NOT quite correct?",
      "options": [
        "Use-case diagrams can be used to represent static models",
        "Sequence model and State machine model are dynamic models",
        "Class diagram can be used to represent static models",
        "We always need both static and dynamic models"
      ],
      "answer": 0,
      "explanation": "Ca sử dụng mô tả mục tiêu và cách tác nhân tương tác với hệ thống. Để thể hiện cấu trúc tĩnh, nên dùng sơ đồ lớp hoặc sơ đồ gói.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-15.pdf",
        "page": 3,
        "label": "Quiz 08.1 · Nguyên tắc thiết kế phần mềm",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Phát biểu nào về mô hình thiết kế là sai?",
      "optionsVi": [
        "Có thể dùng sơ đồ use case để biểu diễn mô hình tĩnh.",
        "Mô hình tuần tự và mô hình máy trạng thái là các mô hình động.",
        "Có thể dùng sơ đồ lớp để biểu diễn mô hình tĩnh.",
        "Luôn cần cả mô hình tĩnh và mô hình động."
      ]
    },
    {
      "id": "quiz-08.1-7",
      "chapter": 7,
      "stem": "(Module/Component) Interface specification is necessary. Why?",
      "options": [
        "All of the other answers are correct.",
        "In some case, each module/component can be upgraded continuously and independently",
        "Modules/components can hide their private attributes/methods",
        "Modules/components can be developed concurrently (in parallel)"
      ],
      "answer": 0,
      "explanation": "Giao diện rõ giúp phát triển độc lập, giảm phụ thuộc vào cài đặt nội bộ và cho phép thay thế thành phần khi giữ nguyên hợp đồng giao tiếp.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-15.pdf",
        "page": 3,
        "label": "Quiz 08.1 · Nguyên tắc thiết kế phần mềm",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Vì sao phải đặc tả giao diện mô-đun hoặc thành phần?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Trong một số trường hợp, mỗi mô-đun hoặc thành phần có thể được nâng cấp liên tục và độc lập.",
        "Mô-đun hoặc thành phần có thể che giấu thuộc tính, phương thức riêng tư.",
        "Có thể phát triển các mô-đun hoặc thành phần đồng thời, song song."
      ]
    },
    {
      "id": "quiz-08.1-8",
      "chapter": 7,
      "stem": "Which of the following explanations is correct?",
      "options": [
        "All of the other answers are correct.",
        "Sequence diagram describes interactions between components (chronologically)",
        "Interface specification is specification about user interface",
        "State diagram is for representing the use-case of the system"
      ],
      "answer": 1,
      "explanation": "Sơ đồ tuần tự sắp xếp các bên tham gia theo chiều ngang. Đọc từ trên xuống dưới để theo dõi thứ tự trao đổi thông điệp.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-15.pdf",
        "page": 4,
        "label": "Quiz 08.1 · Nguyên tắc thiết kế phần mềm",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Phát biểu nào về sơ đồ UML dưới đây là đúng nhất?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Sơ đồ tuần tự mô tả tương tác giữa các thành phần theo thứ tự thời gian.",
        "Đặc tả interface là đặc tả giao diện người dùng.",
        "Sơ đồ trạng thái dùng để biểu diễn use case của hệ thống."
      ]
    },
    {
      "id": "quiz-08.1-9",
      "chapter": 7,
      "stem": "Which of the following explanation about design models is NOT quite correct?",
      "options": [
        "Subsystem models show logical groupings of objects into coherent subsystems and can be represented using package diagrams.",
        "Sequence models show the sequence of object interactions and can be represented using sequence/collaboration diagrams",
        "State machine models show how individual objects change their state in response to events and can be represented using state-chart diagrams.",
        "Inter-connection models show logical communications of the system."
      ],
      "answer": 3,
      "explanation": "Mô hình liên kết cho biết những hệ thống con nào được nối với nhau. Muốn thể hiện các bên trao đổi thông điệp gì và theo thứ tự nào, cần dùng mô hình tương tác.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-15.pdf",
        "page": 4,
        "label": "Quiz 08.1 · Nguyên tắc thiết kế phần mềm",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Cách giải thích nào về mô hình thiết kế chưa chính xác?",
      "optionsVi": [
        "Mô hình hệ con thể hiện việc nhóm các đối tượng thành những hệ con nhất quán, có thể biểu diễn bằng sơ đồ gói.",
        "Mô hình tuần tự thể hiện thứ tự tương tác giữa các đối tượng, có thể biểu diễn bằng sơ đồ tuần tự hoặc cộng tác.",
        "Mô hình máy trạng thái thể hiện từng đối tượng đổi trạng thái khi phản ứng với sự kiện, có thể biểu diễn bằng sơ đồ trạng thái.",
        "Mô hình liên kết thể hiện các trao đổi logic của hệ thống."
      ]
    },
    {
      "id": "quiz-08.1-10",
      "chapter": 7,
      "stem": "Which of the following is correct?",
      "options": [
        "We only need some general idea (written) in the design document, all details must be discussed in the meeting with the developer team.",
        "We do not need details in designing stage, it is possibly changed in programming stage.",
        "In designing a software, it is necessary to ensure that the software can be implemented successfully (under constraints on human power, resources, budgets and project duration).",
        "We shall program a software before writing down the design to ensure that the source code and the design document are matched."
      ],
      "answer": 2,
      "explanation": "Khi đánh giá thiết kế, hãy xét xem nhóm có thể xây dựng hệ thống với nhân lực, thiết bị, ngân sách và thời gian hiện có hay không. Khả năng điều chỉnh về sau không thay thế cho bước đánh giá này.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-15.pdf",
        "page": 5,
        "label": "Quiz 08.1 · Nguyên tắc thiết kế phần mềm",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Phát biểu nào về tính khả thi của thiết kế là đúng?",
      "optionsVi": [
        "Chỉ cần ghi một số ý tưởng tổng quát trong tài liệu thiết kế, mọi chi tiết phải thảo luận tại cuộc họp với nhóm phát triển.",
        "Không cần chi tiết trong giai đoạn thiết kế vì có thể thay đổi ở giai đoạn lập trình.",
        "Khi thiết kế, cần bảo đảm có thể hiện thực thành công phần mềm trong các ràng buộc về nhân lực, tài nguyên, ngân sách và thời gian dự án.",
        "Phải lập trình phần mềm trước khi viết thiết kế để bảo đảm mã nguồn và tài liệu thiết kế khớp nhau."
      ]
    },
    {
      "id": "quiz-08.2-1",
      "chapter": 7,
      "stem": "Which of the following about class diagrams in a design document is correct?",
      "options": [
        "In a system that interacts with end-users, boundary/view classes must be designed.",
        "Each kind of the classes such as entity/model, boundary/view and controller is provided in a separated class diagram.",
        "All the other answers are correct.",
        "May need only an entity class diagram"
      ],
      "answer": 0,
      "explanation": "Lớp giao diện (boundary hoặc view) tiếp nhận thao tác và hiển thị kết quả. Lớp thực thể (entity) quản lý dữ liệu, còn lớp điều khiển (controller) điều phối các bước xử lý.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-16.pdf",
        "page": 1,
        "label": "Quiz 08.2 · Thiết kế hướng đối tượng",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Phát biểu nào về các lớp trong thiết kế hướng đối tượng là đúng?",
      "optionsVi": [
        "Với hệ thống tương tác với người dùng cuối, phải thiết kế các lớp boundary/view.",
        "Mỗi nhóm lớp như entity/model, boundary/view và controller được thể hiện trong một sơ đồ lớp riêng.",
        "Tất cả các phương án khác đều đúng.",
        "Có thể chỉ cần một sơ đồ lớp thực thể (entity)."
      ]
    },
    {
      "id": "quiz-08.2-2",
      "chapter": 7,
      "stem": "In the following description, which object classes can be defined? \"The book management system needs to manage information about book including name, year of publishing, number of pages, publisher, and authors. Notes that, a publisher may publish many book; a book can be written by many authors and an author may write many books.\"",
      "options": [
        "Book, Publisher, Author.",
        "Book, YearOfPublishing, NumberOfPage, Publisher, Author.",
        "Book, NameOfBook, YearOfPublishing, NumberOfPage, Publisher, Author.",
        "All the other answers are correct."
      ],
      "answer": 0,
      "explanation": "Sách, nhà xuất bản và tác giả đều cần được quản lý riêng nên tương ứng với ba lớp Book, Publisher và Author. Tên sách, năm xuất bản và số trang là thuộc tính của Book.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-16.pdf",
        "page": 1,
        "label": "Quiz 08.2 · Thiết kế hướng đối tượng",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Hệ thống quản lý sách lưu tên sách, năm xuất bản, số trang, nhà xuất bản và tác giả. Một nhà xuất bản có thể phát hành nhiều sách. Một cuốn sách có thể có nhiều tác giả và mỗi tác giả có thể viết nhiều sách. Nên xác định những lớp nào?",
      "optionsVi": [
        "Book, Publisher, Author, tức Sách, Nhà xuất bản, Tác giả.",
        "Book, YearOfPublishing, NumberOfPage, Publisher, Author, tức Sách, Năm xuất bản, Số trang, Nhà xuất bản, Tác giả.",
        "Book, NameOfBook, YearOfPublishing, NumberOfPage, Publisher, Author, tức Sách, Tên sách, Năm xuất bản, Số trang, Nhà xuất bản, Tác giả.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-08.2-3",
      "chapter": 7,
      "stem": "Which of the following about diagrams in a design document is correct?",
      "options": [
        "All the other answers are correct.",
        "Class diagrams show descriptions about classes and their relationships.",
        "Class diagrams describe attributes and methods to implement the system.",
        "Sequence diagrams (if any) show interactions between system components."
      ],
      "answer": 0,
      "explanation": "Sơ đồ lớp mô tả lớp, thuộc tính, phương thức và quan hệ. Sơ đồ tuần tự nếu có sẽ làm rõ tương tác giữa các thành phần theo thời gian. Ba phương án này bổ sung các góc nhìn phù hợp cho tài liệu thiết kế.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-16.pdf",
        "page": 2,
        "label": "Quiz 08.2 · Thiết kế hướng đối tượng",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Nhận định nào về các sơ đồ trong tài liệu thiết kế là đúng?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Sơ đồ lớp thể hiện mô tả về các lớp và quan hệ giữa chúng.",
        "Sơ đồ lớp mô tả thuộc tính và phương thức để hiện thực hệ thống.",
        "Sơ đồ tuần tự, nếu có, thể hiện tương tác giữa các thành phần hệ thống."
      ]
    },
    {
      "id": "quiz-08.2-4",
      "chapter": 7,
      "stem": "Which of the following about class diagrams in a design document is NOT quite correct?",
      "options": [
        "Need examples of using classes.",
        "Need the descriptions of all attributes.",
        "May need descriptions about the classes.",
        "Need the descriptions of all methods."
      ],
      "answer": 0,
      "explanation": "Đặc tả lớp cần làm rõ các thuộc tính, thao tác và cách sử dụng lớp. Ví dụ minh họa giúp người đọc dễ hiểu hơn, nhưng có thể bỏ qua nếu nội dung đã rõ.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-16.pdf",
        "page": 2,
        "label": "Quiz 08.2 · Thiết kế hướng đối tượng",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Điều nào không bắt buộc khi đặc tả một lớp?",
      "optionsVi": [
        "Cần có ví dụ sử dụng các lớp.",
        "Cần mô tả mọi thuộc tính.",
        "Có thể cần mô tả về các lớp.",
        "Cần mô tả mọi phương thức."
      ]
    },
    {
      "id": "quiz-08.2-5",
      "chapter": 7,
      "stem": "In the sequence diagram in Fig7.1.2.1, which of the following is INCORRECT?",
      "options": [
        "All component names must be in format \"[object]:Component\" such as \":LibrarianDB\", \"bm:BookModel\".",
        "On opening, the AddBookPage calls getAuthorList and getPublisherList methods from the class LibrarianDB before calling its own method preparePage.",
        "The Librarian triggers the sequence diagram.",
        "The message \"save the book\" is good definition of an operation at design level."
      ],
      "answer": 3,
      "explanation": "Cụm “save the book” mới cho biết mục đích. Để lập trình, nhóm cần tên phương thức, kiểu tham số và kiểu trả về, chẳng hạn saveBook(book: Book): void.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-16.pdf",
        "page": 3,
        "label": "Quiz 08.2 · Thiết kế hướng đối tượng",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Khi thiết kế chi tiết, cách mô tả thao tác nào chưa phù hợp?",
      "image": "assets/figures/quiz08.2-000.png",
      "optionsVi": [
        "Mọi tên thành phần phải có dạng [object]:Component, ví dụ :LibrarianDB hoặc bm:BookModel.",
        "Khi mở, AddBookPage gọi các phương thức getAuthorList và getPublisherList của LibrarianDB trước khi gọi phương thức preparePage của chính nó.",
        "Thủ thư (Librarian) khởi phát chuỗi tương tác.",
        "Thông điệp “save the book” là một định nghĩa tốt của thao tác ở mức thiết kế."
      ]
    },
    {
      "id": "quiz-08.2-6",
      "chapter": 7,
      "stem": "Which of the following in software detail design is INCORRECT?",
      "options": [
        "A detail design document includes all classes and their methods.",
        "Each table in the database needs at least one corresponding class in the software.",
        "Class methods shall be described clearly (such that they can be implemented correctly).",
        "There is possibly some classes that have no methods."
      ],
      "answer": 1,
      "explanation": "Cách tổ chức lớp phụ thuộc vào nghiệp vụ và cách lưu dữ liệu. Một lớp có thể dùng dữ liệu từ nhiều bảng, vì vậy không nhất thiết phải tạo một lớp riêng cho từng bảng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-16.pdf",
        "page": 4,
        "label": "Quiz 08.2 · Thiết kế hướng đối tượng",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Phát biểu nào về ánh xạ bảng dữ liệu sang lớp là không chính xác?",
      "optionsVi": [
        "Tài liệu thiết kế chi tiết gồm tất cả lớp và phương thức của chúng.",
        "Mỗi bảng cơ sở dữ liệu cần ít nhất một lớp tương ứng trong phần mềm.",
        "Phương thức của lớp phải được mô tả rõ để có thể hiện thực đúng.",
        "Có thể có một số lớp không có phương thức."
      ]
    },
    {
      "id": "quiz-08.2-7",
      "chapter": 7,
      "stem": "Which of the following comparing sequence diagram in software specification and design is correct?",
      "options": [
        "There may be no actor.",
        "In design, the “internal components” in a sequence diagram are classes/objects.",
        "In specification, the interactions in a sequence diagram are usually general operations, not detail class methods as in detailed design.",
        "All the other answers are correct."
      ],
      "answer": 3,
      "explanation": "Khi đặc tả, ta quan tâm đến thao tác mà người dùng yêu cầu hệ thống thực hiện. Khi thiết kế, ta chỉ ra những đối tượng nào gọi phương thức của nhau để thực hiện thao tác đó.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-16.pdf",
        "page": 4,
        "label": "Quiz 08.2 · Thiết kế hướng đối tượng",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Sơ đồ tuần tự ở bước đặc tả khác sơ đồ ở bước thiết kế như thế nào?",
      "optionsVi": [
        "Có thể không có actor.",
        "Trong thiết kế, các thành phần bên trong của sơ đồ tuần tự là lớp hoặc đối tượng.",
        "Trong đặc tả, tương tác trên sơ đồ tuần tự thường là thao tác tổng quát, chưa phải phương thức lớp chi tiết như ở thiết kế chi tiết.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-08.2-8",
      "chapter": 7,
      "stem": "In the following description, which object classes can be defined? \"The university is going to build a smart campus system (SCAMS) to make the university smart. In 2019, the system is for the lecture halls, to control the doors, lights, fans, sound systems, projectors, and camera automatically based on the room schedule and the detecting of human.\"",
      "options": [
        "All object classes from the other answers.",
        "Door, Light, Fan, SoundSystem, Projector, Camera.",
        "LectureHall, Door, Light, Fan, SoundSystem, Projector, Camera, RoomSchedule, HumanDetectingService.",
        "LectureHall, Door, Light, Fan, SoundSystem, Projector, Camera, RoomSchedule."
      ],
      "answer": 3,
      "explanation": "Hệ thống cần quản lý giảng đường, lịch sử dụng phòng và từng loại thiết bị. Phát hiện người là một hoạt động. Chưa có đủ căn cứ để bắt buộc tách hoạt động này thành một lớp riêng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-16.pdf",
        "page": 4,
        "label": "Quiz 08.2 · Thiết kế hướng đối tượng",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Một trường đại học muốn tự động điều khiển cửa, đèn, quạt, hệ thống âm thanh, máy chiếu và camera trong giảng đường dựa vào lịch sử dụng phòng và việc có người trong phòng hay không. Từ mô tả này, có thể xác định những lớp đối tượng nào?",
      "optionsVi": [
        "Tất cả lớp đối tượng được nêu trong các phương án còn lại.",
        "Door, Light, Fan, SoundSystem, Projector, Camera, tức Cửa, Đèn, Quạt, Hệ thống âm thanh, Máy chiếu, Camera.",
        "LectureHall, Door, Light, Fan, SoundSystem, Projector, Camera, RoomSchedule, HumanDetectingService, tức Phòng học và thiết bị, Lịch phòng, Dịch vụ nhận diện người.",
        "LectureHall, Door, Light, Fan, SoundSystem, Projector, Camera, RoomSchedule, tức Phòng học và thiết bị, Lịch phòng."
      ]
    },
    {
      "id": "quiz-08.2-9",
      "chapter": 7,
      "stem": "Which of the following about diagrams in a design document is INCORRECT?",
      "options": [
        "Activity diagrams may be provided to represent the activities of (part of) the system.",
        "Collaboration diagrams should be accompanied by sequence diagrams.",
        "Sequence diagrams must be provided to represent interactions between components.",
        "State-chart diagrams may be provided to represent states and the state transitions."
      ],
      "answer": 1,
      "explanation": "Sơ đồ giao tiếp và sơ đồ tuần tự đều mô tả tương tác. Một sơ đồ nhấn mạnh các liên kết, sơ đồ kia nhấn mạnh thứ tự thông điệp. Có thể chọn một trong hai nếu đã thể hiện đủ thông tin.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-16.pdf",
        "page": 5,
        "label": "Quiz 08.2 · Thiết kế hướng đối tượng",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Phát biểu nào về các sơ đồ thiết kế cần xem xét lại?",
      "optionsVi": [
        "Có thể cung cấp sơ đồ hoạt động để biểu diễn hoạt động của toàn bộ hoặc một phần hệ thống.",
        "Sơ đồ cộng tác cần đi kèm sơ đồ tuần tự.",
        "Phải cung cấp sơ đồ tuần tự để thể hiện tương tác giữa các thành phần.",
        "Có thể cung cấp sơ đồ trạng thái để biểu diễn các trạng thái và chuyển trạng thái."
      ]
    },
    {
      "id": "quiz-08.2-10",
      "chapter": 7,
      "stem": "Which of the following abut state diagram in software design is INCORRECT?",
      "options": [
        "We have to provide a state diagram for all of the objects in the system.",
        "Used to show how objects respond to different service requests and the state transitions triggered by these requests.",
        "Events on transitions have to be defined clearly.",
        "Are useful high-level models of a system or an object's run-time behavior."
      ],
      "answer": 0,
      "explanation": "Nên vẽ sơ đồ trạng thái cho đối tượng có hành vi phụ thuộc rõ vào trạng thái hiện tại. Ví dụ, đơn hàng đã giao và đơn hàng đang chờ xác nhận có thể áp dụng các quy tắc hủy khác nhau.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-16.pdf",
        "page": 5,
        "label": "Quiz 08.2 · Thiết kế hướng đối tượng",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Phát biểu nào về việc chọn sơ đồ trạng thái là không đúng?",
      "optionsVi": [
        "Phải cung cấp sơ đồ trạng thái cho tất cả đối tượng trong hệ thống.",
        "Dùng để thể hiện đối tượng phản ứng với các yêu cầu dịch vụ khác nhau và các chuyển trạng thái do chúng kích hoạt.",
        "Sự kiện gắn với các chuyển trạng thái phải được định nghĩa rõ.",
        "Là mô hình mức cao hữu ích về hành vi khi chạy của hệ thống hoặc đối tượng."
      ]
    },
    {
      "id": "quiz-09.1-1",
      "chapter": 7,
      "stem": "What is INCORRECT about open-source development?",
      "options": [
        "Many important open source products used widely in the world: Java, Linux, MySQL.",
        "The source code of a software system is published.",
        "Volunteers are invited to participate in the development process.",
        "Volunteer developers are NOT users of the code."
      ],
      "answer": 3,
      "explanation": "Một người dùng có thể phát hiện lỗi, tự sửa mã rồi gửi bản sửa cho dự án. Như vậy, cùng một người có thể vừa dùng phần mềm, vừa kiểm thử và tham gia phát triển.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-17.pdf",
        "page": 1,
        "label": "Quiz 09.1 · Tái sử dụng và mẫu thiết kế",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Phát biểu nào về phát triển mã nguồn mở là không chính xác?",
      "optionsVi": [
        "Nhiều sản phẩm mã nguồn mở quan trọng được dùng rộng rãi trên thế giới, ví dụ Java, Linux, MySQL.",
        "Mã nguồn của hệ thống phần mềm được công bố.",
        "Mời tình nguyện viên tham gia quá trình phát triển.",
        "Lập trình viên tình nguyện KHÔNG phải là người sử dụng mã nguồn."
      ]
    },
    {
      "id": "quiz-09.1-2",
      "chapter": 7,
      "stem": "Which of the following about design pattern is INCORRECT?",
      "options": [
        "May show the trade-offs of applying the pattern",
        "May describe the results of applying the pattern.",
        "Must describe both the problem and the solution.",
        "Must provide the source code of the pattern to the users"
      ],
      "answer": 3,
      "explanation": "Mẫu thiết kế nêu vấn đề, bối cảnh, cách giải quyết và hệ quả. Người đọc có thể viết mã theo ngôn ngữ và dự án của mình mà không cần mẫu cung cấp sẵn mã nguồn.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-17.pdf",
        "page": 1,
        "label": "Quiz 09.1 · Tái sử dụng và mẫu thiết kế",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Khi mô tả mẫu thiết kế (design pattern), có thể bỏ qua nội dung nào?",
      "optionsVi": [
        "Có thể nêu các đánh đổi khi áp dụng mẫu.",
        "Có thể mô tả kết quả áp dụng mẫu.",
        "Phải mô tả cả vấn đề và giải pháp.",
        "Phải cung cấp mã nguồn của mẫu cho người sử dụng."
      ]
    },
    {
      "id": "quiz-09.1-3",
      "chapter": 7,
      "stem": "In the design pattern Observer _____.",
      "options": [
        "The ConcreteSubject can add and remove Observers (ConcreteObserver) and to issue a notification when the state has changed.",
        "All of the other answers are correct.",
        "The ConcreteObserver automatically displays the state and reflects changes whenever the state is updated.",
        "There are two abstract objects, Subject and Observer, and two concrete objects, ConcreteSubject (inherits Subject) and ConcreteObserver (inherits Observer)."
      ],
      "answer": 1,
      "explanation": "Trong mẫu Observer, nhiều đối tượng có thể đăng ký theo dõi cùng một đối tượng. Khi trạng thái thay đổi, đối tượng được theo dõi sẽ gửi thông báo cho tất cả bên đã đăng ký.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-17.pdf",
        "page": 2,
        "label": "Quiz 09.1 · Tái sử dụng và mẫu thiết kế",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Những nhận định nào về mẫu Observer là đúng?",
      "optionsVi": [
        "ConcreteSubject có thể thêm, xóa Observer/ConcreteObserver và phát thông báo khi trạng thái thay đổi.",
        "Tất cả các phương án khác đều đúng.",
        "ConcreteObserver tự hiển thị trạng thái và phản ánh thay đổi mỗi khi trạng thái được cập nhật.",
        "Có hai đối tượng trừu tượng Subject và Observer, cùng hai đối tượng cụ thể ConcreteSubject kế thừa Subject và ConcreteObserver kế thừa Observer."
      ]
    },
    {
      "id": "quiz-09.1-4",
      "chapter": 7,
      "stem": "What would be considered about license in open-source development?",
      "options": [
        "Open-source has no license, do not need to care about the license.",
        "There are some license models such as GPL, LGPL, BSD for software license on using, development and distribution.",
        "Free to use, but need an agreement from the authors before changing the source code.",
        "Only need to reference (to the original), do not need to care anything else."
      ],
      "answer": 1,
      "explanation": "Mỗi giấy phép quy định những điều kiện riêng khi sử dụng, sửa đổi hoặc phân phối phần mềm. Vì vậy, nhóm cần kiểm tra giấy phép cụ thể của từng thành phần mã nguồn mở.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-17.pdf",
        "page": 2,
        "label": "Quiz 09.1 · Tái sử dụng và mẫu thiết kế",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Cần cân nhắc điều gì về giấy phép khi dùng mã nguồn mở?",
      "optionsVi": [
        "Mã nguồn mở không có giấy phép nên không cần quan tâm đến giấy phép.",
        "Có các mô hình giấy phép như GPL, LGPL, BSD quy định việc sử dụng, phát triển và phân phối phần mềm.",
        "Được tự do sử dụng nhưng phải được tác giả đồng ý trước khi sửa mã nguồn.",
        "Chỉ cần dẫn nguồn gốc, không cần quan tâm điều gì khác."
      ]
    },
    {
      "id": "quiz-09.1-5",
      "chapter": 7,
      "stem": "Which of the following about design pattern is correct?",
      "options": [
        "All of the other answers are correct.",
        "A design pattern is a description of the problem and the essence of its solution.",
        "A problem can be solved by one ore more design patterns.",
        "A design pattern is a way of reusing abstract knowledge about a problem and its solution."
      ],
      "answer": 0,
      "explanation": "Mẫu thiết kế giúp dùng lại cách giải quyết một vấn đề thường gặp. Một bài toán có thể cần kết hợp nhiều mẫu, tùy yêu cầu và ưu nhược điểm của từng mẫu.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-17.pdf",
        "page": 2,
        "label": "Quiz 09.1 · Tái sử dụng và mẫu thiết kế",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Nhận định nào đúng về mẫu thiết kế (design pattern)?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Mẫu thiết kế là mô tả về một vấn đề và phần cốt lõi của giải pháp.",
        "Có thể giải quyết một vấn đề bằng một hoặc nhiều mẫu thiết kế.",
        "Mẫu thiết kế là cách tái sử dụng tri thức trừu tượng về vấn đề và giải pháp của nó."
      ]
    },
    {
      "id": "quiz-09.1-6",
      "chapter": 7,
      "stem": "What can be re-use in software engineering?",
      "options": [
        "Object level: Directly reuse objects from a library rather than writing the code yourself.",
        "Abstraction level: No software is reused directly but knowledge of successful abstractions in the design of your software.",
        "All of the other answers are correct.",
        "Component level: Collections of objects and object classes that you reuse in application systems."
      ],
      "answer": 2,
      "explanation": "Tái sử dụng có nhiều mức gồm ý tưởng và mẫu thiết kế, đối tượng, thành phần, thư viện và cả hệ thống ứng dụng. Mức tái sử dụng quyết định cách đánh giá và tích hợp.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-17.pdf",
        "page": 3,
        "label": "Quiz 09.1 · Tái sử dụng và mẫu thiết kế",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Có thể tái sử dụng những gì trong công nghệ phần mềm?",
      "optionsVi": [
        "Mức đối tượng, tái sử dụng trực tiếp đối tượng từ thư viện thay vì tự viết mã.",
        "Mức trừu tượng, không tái sử dụng trực tiếp phần mềm mà tái sử dụng tri thức về những cách trừu tượng hóa thành công trong thiết kế.",
        "Tất cả các phương án khác đều đúng.",
        "Mức thành phần, tái sử dụng tập hợp đối tượng và lớp đối tượng trong hệ thống ứng dụng."
      ]
    },
    {
      "id": "quiz-09.1-7",
      "chapter": 7,
      "stem": "Which of the following diagrams CANNOT be in a design document?",
      "options": [
        "Sequence/collaboration diagram.",
        "State-chart diagram.",
        "Use-case diagram.",
        "Activity diagram."
      ],
      "answer": 2,
      "explanation": "Đề xếp sơ đồ ca sử dụng vào tài liệu yêu cầu vì sơ đồ mô tả mục tiêu của tác nhân. Nhóm vẫn có thể trích dẫn sơ đồ này trong tài liệu thiết kế để giải thích một quyết định.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-17.pdf",
        "page": 3,
        "label": "Quiz 09.1 · Tái sử dụng và mẫu thiết kế",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Theo cách phân chia tài liệu của quiz, sơ đồ nào không thuộc tài liệu thiết kế?",
      "optionsVi": [
        "Sơ đồ tuần tự hoặc cộng tác.",
        "Sơ đồ trạng thái.",
        "Sơ đồ use case.",
        "Sơ đồ hoạt động."
      ]
    },
    {
      "id": "quiz-09.1-8",
      "chapter": 7,
      "stem": "To apply a design pattern, _____.",
      "options": [
        "We need to ask the customers which design pattern they don't want to use.",
        "We need to recognize that any design problem you are facing may have an associated pattern that can be applied.",
        "All of the other answers are correct.",
        "We need to ask the programmers which design pattern they are familiar with."
      ],
      "answer": 1,
      "explanation": "Hãy xác định vấn đề cần giải quyết, đối chiếu với bối cảnh của mẫu rồi cân nhắc lợi ích và chi phí khi áp dụng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-17.pdf",
        "page": 3,
        "label": "Quiz 09.1 · Tái sử dụng và mẫu thiết kế",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Cần xem xét điều gì trước khi áp dụng một mẫu thiết kế?",
      "optionsVi": [
        "Cần hỏi khách hàng họ không muốn dùng mẫu thiết kế nào.",
        "Cần nhận biết vấn đề thiết kế đang gặp có thể có mẫu tương ứng để áp dụng.",
        "Tất cả các phương án khác đều đúng.",
        "Cần hỏi lập trình viên họ quen thuộc với mẫu thiết kế nào."
      ]
    },
    {
      "id": "quiz-09.1-9",
      "chapter": 7,
      "stem": "Which of the following about the design pattern Observer is correct?",
      "options": [
        "All of the other answers are correct.",
        "When the object changes (its state), the displays will be notified and update.",
        "Separates the display of object state from the object itself and allows multiple displays of state of an object.",
        "Increase the “minimal coupling” between Subject and Observer: The subject does not require knowledge of the observer; and the observer only needs to know how to get new data."
      ],
      "answer": 0,
      "explanation": "Đối tượng được theo dõi (subject) gửi thông báo khi trạng thái thay đổi. Các đối tượng đã đăng ký (observer) tự cập nhật khi nhận thông báo. Nhờ dùng chung giao diện, bên gửi không cần biết chi tiết từng bên nhận.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-17.pdf",
        "page": 4,
        "label": "Quiz 09.1 · Tái sử dụng và mẫu thiết kế",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Nhận định nào về mẫu Observer là đúng?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Khi đối tượng đổi trạng thái, các phần hiển thị được thông báo và cập nhật.",
        "Tách phần hiển thị trạng thái ra khỏi đối tượng, cho phép nhiều cách hiển thị cùng trạng thái của một đối tượng.",
        "Tăng tính liên kết tối thiểu giữa Subject và Observer, Subject không cần biết chi tiết Observer, Observer chỉ cần biết cách lấy dữ liệu mới."
      ]
    },
    {
      "id": "quiz-09.1-10",
      "chapter": 7,
      "stem": "Which of the following about design pattern is INCORRECT?",
      "options": [
        "Can be implemented in more than programming languages",
        "Can only be used when the consequence has no bad effect to the design.",
        "Usually be accompanied by examples of applying the pattern in practice.",
        "A design pattern can only be used for exactly the described problem."
      ],
      "answer": 3,
      "explanation": "Có thể áp dụng một mẫu cho nhiều bài toán có chung bản chất. Tên lớp, dữ liệu và cách triển khai cụ thể có thể khác nhau giữa các dự án.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-17.pdf",
        "page": 4,
        "label": "Quiz 09.1 · Tái sử dụng và mẫu thiết kế",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Nhận định nào giới hạn quá mức phạm vi áp dụng một mẫu thiết kế?",
      "optionsVi": [
        "Có thể hiện thực bằng nhiều ngôn ngữ lập trình.",
        "Chỉ có thể dùng khi hệ quả không gây tác động xấu đến thiết kế.",
        "Thường đi kèm ví dụ áp dụng mẫu trong thực tế.",
        "Một mẫu thiết kế chỉ có thể dùng cho đúng vấn đề được mô tả."
      ]
    },
    {
      "id": "quiz-09.2-1",
      "chapter": 7,
      "stem": "Which of the following choices of Observer, Iterator, Decorator is the best?",
      "options": [
        "Notify multiple object about the changes of an object: Observer",
        "Provide a way to access the elements of an aggregate object sequentially without exposing its underlying representation: Iterator",
        "The choices in all of the other answers are all good.",
        "Allow to extend functions of a class at run-time: Decorator"
      ],
      "answer": 2,
      "explanation": "Observer thông báo thay đổi cho nhiều đối tượng. Iterator duyệt phần tử mà không lộ biểu diễn nội bộ. Decorator bổ sung trách nhiệm cho một đối tượng qua thành phần bọc.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-18.pdf",
        "page": 1,
        "label": "Quiz 09.2 · Áp dụng các mẫu thiết kế",
        "question": 1
      },
      "ocr": false,
      "stemVi": "Chọn cách sử dụng phù hợp cho Observer, Iterator và Decorator.",
      "optionsVi": [
        "Thông báo cho nhiều đối tượng khi một đối tượng thay đổi bằng Observer.",
        "Truy cập tuần tự các phần tử của một đối tượng tập hợp mà không lộ cách biểu diễn bên trong bằng Iterator.",
        "Tất cả các phương án khác đều phù hợp.",
        "Mở rộng chức năng của lớp khi chạy bằng Decorator."
      ]
    },
    {
      "id": "quiz-09.2-2",
      "chapter": 7,
      "stem": "Which of the following choices of Client-server, Facade, Iterator is the best?",
      "options": [
        "Provide a way to access the elements of an aggregate object sequentially without exposing its underlying representation: Iterator",
        "Notify multiple object about the changes of an object: Client-server",
        "The choices in all of the other answers are all good.",
        "Extend the (module/component) interface of a developing object: Facade"
      ],
      "answer": 0,
      "explanation": "Iterator cung cấp cách duyệt tuần tự tập phần tử mà không phơi bày cấu trúc bên trong. Facade đơn giản hóa giao diện hệ thống con, Client-server là mẫu kiến trúc.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-18.pdf",
        "page": 1,
        "label": "Quiz 09.2 · Áp dụng các mẫu thiết kế",
        "question": 2
      },
      "ocr": false,
      "stemVi": "Trong các lựa chọn Client-server, Facade và Iterator, cách dùng nào phù hợp nhất?",
      "optionsVi": [
        "Truy cập tuần tự các phần tử của một đối tượng tập hợp mà không lộ cách biểu diễn bên trong bằng Iterator.",
        "Thông báo cho nhiều đối tượng khi một đối tượng thay đổi bằng Client–server.",
        "Tất cả các phương án khác đều phù hợp.",
        "Mở rộng giao diện mô-đun hoặc thành phần của đối tượng đang phát triển bằng Facade."
      ]
    },
    {
      "id": "quiz-09.2-3",
      "chapter": 7,
      "stem": "Which of the following choices of MVC, Adapter is the best?",
      "options": [
        "Separate models, views, and controllers: MVC (model-view-controller)",
        "Change the name or make new interface for an old object: Adapter",
        "Make new (composite) method from incompatible methods: Adapter",
        "The choices in all of the other answers are all good."
      ],
      "answer": 3,
      "explanation": "MVC tách dữ liệu, giao diện hiển thị và phần xử lý tương tác. Adapter chuyển lời gọi từ giao diện bên sử dụng mong đợi sang giao diện có sẵn mà không cần sửa lớp ban đầu.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-18.pdf",
        "page": 2,
        "label": "Quiz 09.2 · Áp dụng các mẫu thiết kế",
        "question": 3
      },
      "ocr": false,
      "stemVi": "Cách áp dụng MVC và Adapter nào là phù hợp?",
      "optionsVi": [
        "Tách model, view và controller bằng MVC.",
        "Đổi tên hoặc tạo giao diện mới cho một đối tượng cũ bằng Adapter.",
        "Tạo phương thức tổ hợp mới từ các phương thức không tương thích bằng Adapter.",
        "Tất cả các phương án khác đều phù hợp."
      ]
    },
    {
      "id": "quiz-09.2-4",
      "chapter": 7,
      "stem": "Which of the following in software detail design is correct?",
      "options": [
        "There may be more than one view class controlled by a single controller class in MVC model.",
        "In working with data, we need to design (describe) data loading/storing operators/methods.",
        "In separating model-view-controller (as in MVC model), all classes for model, view and controller shall be designed (described).",
        "All the other answers are correct."
      ],
      "answer": 3,
      "explanation": "Trong MVC, một controller có thể điều phối nhiều view. Thiết kế cần mô tả các lớp Model, View và Controller cần dùng, đồng thời chỉ rõ các thao tác đọc/lưu dữ liệu để có thể triển khai.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-18.pdf",
        "page": 2,
        "label": "Quiz 09.2 · Áp dụng các mẫu thiết kế",
        "question": 4
      },
      "ocr": false,
      "stemVi": "Nhận định nào về thiết kế chi tiết phần mềm là đúng?",
      "optionsVi": [
        "Trong MVC, một lớp controller có thể điều khiển nhiều hơn một lớp view.",
        "Khi làm việc với dữ liệu, cần thiết kế và mô tả các thao tác hoặc phương thức đọc, lưu dữ liệu.",
        "Khi tách model–view–controller theo MVC, cần thiết kế và mô tả tất cả lớp model, view, controller.",
        "Tất cả các phương án khác đều đúng."
      ]
    },
    {
      "id": "quiz-09.2-5",
      "chapter": 7,
      "stem": "The design pattern Adapter ___ .",
      "options": [
        "All of the other answers are correct.",
        "Reduce dependencies of outside code on the inner workings of a library,",
        "Adapts the interface of an (already existing) class without changing it.",
        "Wrap a poorly designed collection of APIs with a single well-designed API."
      ],
      "answer": 2,
      "explanation": "Adapter tạo lớp trung gian cung cấp giao diện mong đợi, chuyển lời gọi sang đối tượng có sẵn và giữ nguyên cài đặt của lớp đó.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-18.pdf",
        "page": 2,
        "label": "Quiz 09.2 · Áp dụng các mẫu thiết kế",
        "question": 5
      },
      "ocr": false,
      "stemVi": "Mẫu Adapter thực hiện nhiệm vụ gì?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Giảm phụ thuộc của mã bên ngoài vào hoạt động nội bộ của thư viện.",
        "Điều chỉnh giao diện của một lớp đã tồn tại mà không thay đổi lớp đó.",
        "Bao bọc một tập API thiết kế kém bằng một API duy nhất được thiết kế tốt."
      ]
    },
    {
      "id": "quiz-09.2-6",
      "chapter": 7,
      "stem": "The design pattern Decorator ___ .",
      "options": [
        "All of the other answers are correct.",
        "Responsibilities should be added to (and removed from) an object dynamically at run-time.",
        "Ensures that a class has only one instance and allows the instance of the class be accessed easily.",
        "Reduce dependencies of outside code on the inner workings of a library,"
      ],
      "answer": 1,
      "explanation": "Decorator bọc đối tượng để bổ sung hành vi nhưng vẫn giữ giao diện ban đầu. Có thể kết hợp nhiều lớp bọc thay vì tạo lớp con riêng cho từng tổ hợp tính năng.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-18.pdf",
        "page": 3,
        "label": "Quiz 09.2 · Áp dụng các mẫu thiết kế",
        "question": 6
      },
      "ocr": false,
      "stemVi": "Mẫu Decorator thực hiện nhiệm vụ gì?",
      "optionsVi": [
        "Tất cả các phương án khác đều đúng.",
        "Cần thêm hoặc bỏ trách nhiệm của một đối tượng một cách động khi chạy.",
        "Bảo đảm một lớp chỉ có một thể hiện và cho phép truy cập thể hiện đó dễ dàng.",
        "Giảm phụ thuộc của mã bên ngoài vào hoạt động nội bộ của thư viện."
      ]
    },
    {
      "id": "quiz-09.2-7",
      "chapter": 7,
      "stem": "The design pattern Singleton ___ .",
      "options": [
        "Ensures that a class has only one instance and allows the instance of the class be accessed easily.",
        "All of the other answers are correct.",
        "Reduce dependencies of outside code on the inner workings of a library,",
        "Wrap a poorly designed collection of APIs with a single well-designed API."
      ],
      "answer": 0,
      "explanation": "Singleton kiểm soát việc tạo đối tượng để lớp chỉ có một thể hiện (instance) trong phạm vi đã định. Các nơi cần dùng đều truy cập cùng thể hiện đó.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-18.pdf",
        "page": 3,
        "label": "Quiz 09.2 · Áp dụng các mẫu thiết kế",
        "question": 7
      },
      "ocr": false,
      "stemVi": "Mẫu Singleton bảo đảm điều gì?",
      "optionsVi": [
        "Bảo đảm một lớp chỉ có một thể hiện và cho phép truy cập thể hiện đó dễ dàng.",
        "Tất cả các phương án khác đều đúng.",
        "Giảm phụ thuộc của mã bên ngoài vào hoạt động nội bộ của thư viện.",
        "Bao bọc một tập API thiết kế kém bằng một API duy nhất được thiết kế tốt."
      ]
    },
    {
      "id": "quiz-09.2-8",
      "chapter": 7,
      "stem": "Which of the following choices of Observer, Facade, Decorator is the best?",
      "options": [
        "Extend the (module/component) interface of a developing object: Facade",
        "The choices in all of the other answers are all good.",
        "Notify multiple object about the changes of an object: Observer",
        "Separate models, views, and controllers: Decorator"
      ],
      "answer": 2,
      "explanation": "Với Observer, nhiều đối tượng có thể đăng ký theo dõi cùng một nguồn. Khi dữ liệu thay đổi, nguồn gửi thông báo cho tất cả bên đã đăng ký.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-18.pdf",
        "page": 3,
        "label": "Quiz 09.2 · Áp dụng các mẫu thiết kế",
        "question": 8
      },
      "ocr": false,
      "stemVi": "Mẫu nào phù hợp để thông báo thay đổi của một đối tượng cho nhiều đối tượng khác?",
      "optionsVi": [
        "Mở rộng giao diện mô-đun hoặc thành phần của đối tượng đang phát triển bằng Facade.",
        "Tất cả các phương án khác đều phù hợp.",
        "Thông báo cho nhiều đối tượng khi một đối tượng thay đổi bằng Observer.",
        "Tách model, view và controller bằng Decorator."
      ]
    },
    {
      "id": "quiz-09.2-9",
      "chapter": 7,
      "stem": "Which of the following choices of Decorator, Facade, Interpreter is the best?",
      "options": [
        "Reduce the (module/component) interface of a developing object: Facade",
        "Separate data and controller: Decorator",
        "The choices in all of the other answers are all good.",
        "Provide a way to access the elements of an aggregate object sequentially without exposing its underlying representation: Interpreter"
      ],
      "answer": 0,
      "explanation": "Facade gom nhiều thao tác của một hệ thống con vào một giao diện đơn giản. Adapter lại giúp hai giao diện khác nhau làm việc được với nhau.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-18.pdf",
        "page": 4,
        "label": "Quiz 09.2 · Áp dụng các mẫu thiết kế",
        "question": 9
      },
      "ocr": false,
      "stemVi": "Mẫu nào phù hợp để cung cấp giao diện đơn giản cho một hệ thống con?",
      "optionsVi": [
        "Thu gọn giao diện mô-đun hoặc thành phần của đối tượng đang phát triển bằng Facade.",
        "Tách dữ liệu và controller bằng Decorator.",
        "Tất cả các phương án khác đều phù hợp.",
        "Truy cập tuần tự các phần tử của một đối tượng tập hợp mà không lộ cách biểu diễn bên trong bằng Interpreter."
      ]
    },
    {
      "id": "quiz-09.2-10",
      "chapter": 7,
      "stem": "The design pattern Facade ___ .",
      "options": [
        "Wrap a poorly designed collection of APIs with a single well-designed API.",
        "Reduce dependencies of outside code on the inner workings of a library, since most code uses the Facade, thus allowing more flexibility in developing the system.",
        "All of the other answers are correct.",
        "Provides a simplified interface to a larger body of code, such as a class library."
      ],
      "answer": 2,
      "explanation": "Facade cung cấp một cách gọi đơn giản để thực hiện các thao tác phức tạp bên trong hệ thống con. Nhờ đó, bên sử dụng ít phụ thuộc vào chi tiết triển khai.",
      "answerOrigin": "source",
      "source": {
        "path": "Quiz-18.pdf",
        "page": 4,
        "label": "Quiz 09.2 · Áp dụng các mẫu thiết kế",
        "question": 10
      },
      "ocr": false,
      "stemVi": "Những nhận định nào về Facade là đúng?",
      "optionsVi": [
        "Bao bọc một tập API thiết kế kém bằng một API duy nhất được thiết kế tốt.",
        "Giảm phụ thuộc của mã bên ngoài vào hoạt động nội bộ của thư viện vì phần lớn mã sử dụng Facade, qua đó tăng tính linh hoạt khi phát triển hệ thống.",
        "Tất cả các phương án khác đều đúng.",
        "Cung cấp giao diện đơn giản hơn cho một khối mã lớn, chẳng hạn thư viện lớp."
      ]
    },
    {
      "id": "exam231-1",
      "chapter": 5,
      "stem": "Mối quan hệ nào phù hợp khi mô tả một người làm việc cho một công ty, một công ty có nhiều văn phòng?",
      "options": [
        "Association.",
        "Inheritance.",
        "Aggregation.",
        "Composition."
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "“Làm việc cho” là mối liên hệ giữa người và công ty nên dùng quan hệ liên kết (association). Thông tin về các văn phòng mô tả một cặp đối tượng khác.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 1,
        "question": 1
      },
      "stemVi": "Một người làm việc cho một công ty có nhiều văn phòng. Trong UML, nên dùng quan hệ nào để mô tả việc người đó làm cho công ty?",
      "optionsVi": [
        "Association.",
        "Inheritance.",
        "Aggregation.",
        "Composition."
      ]
    },
    {
      "id": "exam231-2",
      "chapter": 6,
      "stem": "Kiểu kiến trúc nào bạn thấy trong hình dưới đây?",
      "options": [
        "Layered architecture",
        "Client - server",
        "Pipe and filters",
        "Repository"
      ],
      "answer": 1,
      "answerOrigin": "source",
      "explanation": "Các máy khách gửi yêu cầu qua Internet đến những máy chủ cung cấp dịch vụ. Đây là kiến trúc máy khách – máy chủ (client–server), dù mỗi máy chủ có thể phụ trách một dịch vụ riêng.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 1,
        "question": 2
      },
      "image": "assets/figures/exam231-000.png",
      "stemVi": "Hình dưới đây minh họa kiểu kiến trúc nào?",
      "optionsVi": [
        "Layered architecture",
        "Client - server",
        "Pipe and filters",
        "Repository"
      ]
    },
    {
      "id": "exam231-3",
      "chapter": 5,
      "stem": "Biểu tượng hình chữ nhật có chứa một biểu tượng nhỏ hơn ở góc dưới cùng bên phải là gì?",
      "options": [
        "Một hoạt động phụ",
        "Một ghi chú",
        "Một tài nguyên",
        "Một lỗi"
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "Ký hiệu này cho biết bước đang xét gọi một hoạt động con. Nhờ vậy, nhóm có thể mô tả chi tiết hoạt động đó trong một sơ đồ riêng.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 1,
        "question": 3
      },
      "stemVi": "Trong sơ đồ, hình chữ nhật có ký hiệu nhỏ ở góc dưới bên phải biểu thị điều gì?",
      "optionsVi": [
        "Một hoạt động phụ",
        "Một ghi chú",
        "Một tài nguyên",
        "Một lỗi"
      ]
    },
    {
      "id": "exam231-4",
      "chapter": 10,
      "stem": "Trong tích hợp liên tục (Continuous Integration) và chuyển giao liên tục (Continuous Delivery) (CI/CD), để CI hoạt động, các nhà phát triển riêng lẻ nên ______",
      "options": [
        "Kiểm tra thủ công nhanh nhất có thể và thường xuyên nạp mã nguồn chưa được biên dịch (commit uncompiled code).",
        "Tập trung cho việc tích hợp và sửa lỗi các bản build bị lỗi (broken build) sau.",
        "Commit thường xuyên và chỉ commit mã nguồn thực thi được (working code), viết các lệnh kiểm tra tự động và sửa các bản build bị lỗi (broken build) ngay lập tức",
        "Tất cả câu trả lời trên đều đúng"
      ],
      "answer": 2,
      "answerOrigin": "source",
      "explanation": "Lập trình viên cần thường xuyên đưa mã đã chạy được vào kho chung. Hệ thống tự động biên dịch và kiểm thử sau mỗi lần tích hợp. Nếu có lỗi, nhóm cần xử lý ngay.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 1,
        "question": 4
      },
      "stemVi": "Để tích hợp liên tục (CI) hoạt động hiệu quả, mỗi lập trình viên nên làm gì?",
      "optionsVi": [
        "Kiểm tra thủ công thật nhanh và thường xuyên đưa mã chưa biên dịch vào kho chung.",
        "Ưu tiên tích hợp trước, để sau mới sửa lỗi khi tạo bản dựng.",
        "Thường xuyên lưu thay đổi (commit) khi mã đã chạy được, viết kiểm thử tự động và sửa ngay khi bản dựng gặp lỗi.",
        "Tất cả câu trả lời trên đều đúng"
      ]
    },
    {
      "id": "exam231-5",
      "chapter": 5,
      "stem": "Trong một lược đồ lớp",
      "options": [
        "Kiểu dữ liệu của các thuộc tính là không thể thiếu",
        "Kiểu dữ liệu của các tham số trong hàm là không thể thiếu",
        "Kiểu dữ liệu trả về của phương thức là không thể thiếu",
        "Không có câu nào đúng"
      ],
      "answer": 3,
      "answerOrigin": "source",
      "explanation": "Sơ đồ lớp phân tích có thể lược bỏ chi tiết kiểu dữ liệu để tập trung vào khái niệm. Ở mức thiết kế chi tiết, kiểu thuộc tính, tham số và kết quả cần đủ rõ để triển khai.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 1,
        "question": 5
      },
      "stemVi": "Nhận định nào đúng với mọi sơ đồ lớp UML?",
      "optionsVi": [
        "Kiểu dữ liệu của các thuộc tính là không thể thiếu",
        "Kiểu dữ liệu của các tham số trong hàm là không thể thiếu",
        "Kiểu dữ liệu trả về của phương thức là không thể thiếu",
        "Không có câu nào đúng"
      ]
    },
    {
      "id": "exam231-6",
      "chapter": 5,
      "stem": "Mối quan hệ “extend” trong use-case biểu thị là gì ?",
      "options": [
        "Use case A chứa use case B",
        "Use case B là một bước bắt buộc của use case A",
        "Use case A chỉ có thể xảy ra khi use case B xảy ra",
        "Use case B chỉ có thể xảy ra khi use case A xảy ra"
      ],
      "answer": 3,
      "answerOrigin": "source",
      "explanation": "B mở rộng A. Khi A đang diễn ra và điều kiện phù hợp được thỏa mãn, B có thể thực hiện thêm một số bước. A vẫn có thể hoàn tất mà không cần B.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 1,
        "question": 6
      },
      "image": "assets/figures/exam231-002.png",
      "stemVi": "Trong hình, quan hệ «extend» giữa hai ca sử dụng có ý nghĩa gì?",
      "optionsVi": [
        "Use case A chứa use case B",
        "Use case B là một bước bắt buộc của use case A",
        "Use case A chỉ có thể xảy ra khi use case B xảy ra",
        "Use case B chỉ có thể xảy ra khi use case A xảy ra"
      ]
    },
    {
      "id": "exam231-7",
      "chapter": 5,
      "stem": "Mục đích của composite state trong State-chart diagram là gì?",
      "options": [
        "Để đơn giản hóa sơ đồ bằng cách biểu diễn nhiều trạng thái thành một",
        "Để chỉ ra rằng nhiều trạng thái đang hoạt động đồng thời",
        "Để hiện thị trạng thái đồng thời của máy trạng thái",
        "Để thể hiện trạng thái ban đầu của máy trạng thái"
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "Một trạng thái phức hợp có thể chứa nhiều trạng thái con, giúp sơ đồ gọn và dễ đọc hơn. Muốn biểu diễn nhiều trạng thái hoạt động đồng thời, cần xét các vùng song song trong trạng thái đó.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 1,
        "question": 7
      },
      "stemVi": "Trong sơ đồ trạng thái, trạng thái phức hợp (composite state) dùng để làm gì?",
      "optionsVi": [
        "Để đơn giản hóa sơ đồ bằng cách biểu diễn nhiều trạng thái thành một",
        "Để chỉ ra rằng nhiều trạng thái đang hoạt động đồng thời",
        "Hiển thị các trạng thái đồng thời của máy trạng thái.",
        "Để thể hiện trạng thái ban đầu của máy trạng thái"
      ]
    },
    {
      "id": "exam231-8",
      "chapter": 5,
      "stem": "Xử lý song song được mô tả như thế nào trong sơ đồ trình tự?",
      "options": [
        "Overlapping lifelines",
        "Parallel messages",
        "Combined fragment with “par” operator",
        "Multiple activation bars"
      ],
      "answer": 2,
      "answerOrigin": "source",
      "explanation": "Khung kết hợp có nhãn par cho biết các nhánh tương tác bên trong có thể diễn ra song song.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 2,
        "question": 8
      },
      "stemVi": "Sơ đồ tuần tự dùng ký hiệu nào để biểu diễn xử lý song song?",
      "optionsVi": [
        "Các đường sống chồng lên nhau.",
        "Các thông điệp song song.",
        "Khung kết hợp (combined fragment) với toán tử par.",
        "Nhiều thanh thực thi (activation bar)."
      ]
    },
    {
      "id": "exam231-9",
      "chapter": 5,
      "stem": "Trong một Sequence Diagram, một object có thể đại diện cho điều gì ?",
      "options": [
        "Chỉ các phương thức được thực thi trong hệ thống",
        "Chỉ các biến hoặc dữ liệu được truyển đi",
        "Các thực thể như instance của class, component hệ thống, hoặc người dung.",
        "Các quy tắc kinh doanh hoặc logic nghiệp vụ"
      ],
      "answer": 2,
      "answerOrigin": "source",
      "explanation": "Mỗi đường sống (lifeline) đại diện cho một bên tham gia tương tác. Đó có thể là một đối tượng của lớp, một thành phần hệ thống hoặc một vai trò người dùng.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 2,
        "question": 9
      },
      "stemVi": "Trong sơ đồ tuần tự, một đối tượng tham gia tương tác có thể đại diện cho điều gì?",
      "optionsVi": [
        "Chỉ các phương thức được thực thi trong hệ thống",
        "Chỉ các biến hoặc dữ liệu được truyền đi.",
        "Một thể hiện của lớp, một thành phần hệ thống hoặc một người dùng.",
        "Các quy tắc kinh doanh hoặc logic nghiệp vụ"
      ]
    },
    {
      "id": "exam231-10",
      "chapter": 1,
      "stem": "Điều nào sau đây là/ không phải là trách nhiệm của kỹ sư phần mềm?",
      "options": [
        "Đáp ứng thỏa mãn yêu cầu của khách hàng trong mọi hoàn cảnh",
        "Liên quan đến các trách nhiệm rộng hơn chứ không chỉ đơn thuần là áp dụng các kỹ năng kỹ thuật",
        "Đảm bảo các sản phẩm phần mềm chuyên nghiệp nhất có thể",
        "Hãy công bằng và hành động không phân biệt đối xử"
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "Trách nhiệm nghề nghiệp bao gồm chất lượng, công bằng và lợi ích công chúng. Đáp ứng yêu cầu khách hàng trong mọi hoàn cảnh có thể xung đột với an toàn hoặc nghĩa vụ nghề nghiệp.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 2,
        "question": 10
      },
      "stemVi": "Điều nào sau đây không thuộc trách nhiệm của kỹ sư phần mềm?",
      "optionsVi": [
        "Đáp ứng yêu cầu của khách hàng trong mọi hoàn cảnh.",
        "Đảm nhận cả những trách nhiệm ngoài phạm vi kỹ thuật.",
        "Cố gắng tạo ra sản phẩm đạt tiêu chuẩn nghề nghiệp cao nhất có thể.",
        "Đối xử công bằng và không phân biệt đối xử."
      ]
    },
    {
      "id": "exam231-11",
      "chapter": 5,
      "stem": "Làm thể nào để biểu diễn phương thức private trong lược đồ lớp?",
      "options": [
        "Sử dụng biểu tượng “-“ trước tên phương thức",
        "Sử dụng biểu tượng “+“ trước tên phương thức",
        "Sử dụng biểu tượng “#“ trước tên phương thức",
        "Sử dụng biểu tượng “`“ trước tên phương thức"
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "Dấu trừ trước tên thuộc tính hay phương thức biểu diễn private. Dấu cộng là public, dấu thăng là protected, dấu ngã là package visibility.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 2,
        "question": 11
      },
      "stemVi": "Trong sơ đồ lớp, dùng ký hiệu nào để biểu diễn phương thức riêng tư (private)?",
      "optionsVi": [
        "Dấu trừ (−) trước tên phương thức.",
        "Dấu cộng (+) trước tên phương thức.",
        "Dấu thăng (#) trước tên phương thức.",
        "Dấu huyền trước tên phương thức."
      ]
    },
    {
      "id": "exam231-12",
      "chapter": 3,
      "stem": "Trong scrum framework ( Quy trình phát triển Agile ) sự khác nhau giữa Product Backlog và Sprint Backlog là gì?",
      "options": [
        "Product backlog ít chi tiết hơn, Sprint backlog rất chi tiết.",
        "Prodduct backlog: là những câu chuyện người dùng / tính năng (user stories/features); sprint backlog: là các nhiệm vụ cụ thể (tasks).",
        "Product backlog: được điều chỉnh (thường xuyên) hàng tuần; Sprint backlog: được điều chỉnh hằng ngày",
        "Tất cả các đáp án trên đều đúng"
      ],
      "answer": null,
      "answerOrigin": "source-disputed",
      "explanation": "Đề gốc chọn D. Tuy nhiên, Scrum không bắt buộc cập nhật Product Backlog theo tuần. Sprint Backlog còn bao gồm mục tiêu Sprint và kế hoạch thực hiện nên không thể chỉ xem đó là danh sách nhiệm vụ.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 2,
        "question": 12
      },
      "sourceAnswer": 3,
      "stemVi": "Trong Scrum, Product Backlog và Sprint Backlog khác nhau như thế nào?",
      "optionsVi": [
        "Product Backlog ít chi tiết hơn, còn Sprint Backlog rất chi tiết.",
        "Product Backlog gồm các câu chuyện người dùng hoặc tính năng. Sprint Backlog gồm các nhiệm vụ cụ thể.",
        "Product Backlog được cập nhật hằng tuần, còn Sprint Backlog được cập nhật hằng ngày.",
        "Tất cả các đáp án trên đều đúng"
      ]
    },
    {
      "id": "exam231-13",
      "chapter": 5,
      "stem": "Mối quan hệ “include” trong use case biểu thị gì?",
      "options": [
        "Use case A chứa use case B",
        "Use case B là một bước bắt buộc của use case A",
        "Use case A chỉ có thể xảy ra khi use case B xảy ra",
        "Use case B chỉ có thể xảy ra khi use case A xảy ra"
      ],
      "answer": 1,
      "answerOrigin": "source",
      "explanation": "A bao gồm B. Khi thực hiện A đến điểm gọi B, hệ thống phải thực hiện B. Nhờ vậy, nhiều ca sử dụng có thể dùng chung phần xử lý này.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 2,
        "question": 13
      },
      "image": "assets/figures/exam231-002.png",
      "stemVi": "Trong hình, quan hệ «include» giữa hai ca sử dụng có ý nghĩa gì?",
      "optionsVi": [
        "Use case A chứa use case B",
        "Use case B là một bước bắt buộc của use case A",
        "Use case A chỉ có thể xảy ra khi use case B xảy ra",
        "Use case B chỉ có thể xảy ra khi use case A xảy ra"
      ]
    },
    {
      "id": "exam231-14",
      "chapter": 4,
      "stem": "Một công ty đang phát triển một trò chơi di động mới. Trò chơi phải mang lại thử thách và thú vị cho người chơi, nhưng đồng thời phải dễ học và chơi. Yêu cầu phi chức năng nào sau đây là quan trọng nhất đối với trò chơi này?",
      "options": [
        "Trò chơi phải có đồ họa chất lượng cao",
        "Trò chơi phải có nhạc nền hấp dẫn",
        "Trò chơi phải gây nghiện và có thể chơi nhiều lần",
        "Trò chơi phải dễ điều khiển và điều hướng"
      ],
      "answer": 3,
      "answerOrigin": "source",
      "explanation": "Người mới cần nhanh chóng hiểu cách điều khiển và di chuyển giữa các màn hình. Đó là biểu hiện của tính dễ sử dụng (usability).",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 2,
        "question": 14
      },
      "stemVi": "Một trò chơi di động cần vừa thú vị, có tính thử thách, vừa dễ học và dễ chơi. Yêu cầu phi chức năng nào quan trọng nhất để người mới dễ làm quen?",
      "optionsVi": [
        "Trò chơi phải có đồ họa chất lượng cao",
        "Trò chơi phải có nhạc nền hấp dẫn",
        "Trò chơi phải gây nghiện và có thể chơi nhiều lần",
        "Trò chơi phải dễ điều khiển và điều hướng"
      ]
    },
    {
      "id": "exam231-15",
      "chapter": 4,
      "stem": "Các bên liên quan (stakeholders) đối với phần mềm quản lý khách sạn là ai?",
      "options": [
        "Nhân viên quản trị hệ thống thanh toán- họ đưa ra một số yêu cầu phần mềm liên quan đến dịch vụ thanh toán",
        "Người quản lý khách sạn – họ cung cấp một số yêu cầu phần mềm",
        "Nhân viên khách sạn – họ trình bày những mong đợi các tính năng của phần mềm có liên quan đến công việc của họ",
        "Tất cả những đối tượng nêu trên."
      ],
      "answer": 3,
      "answerOrigin": "source",
      "explanation": "Stakeholder là bên có liên quan, chịu ảnh hưởng hoặc cung cấp ràng buộc cho hệ thống. Cả quản lý, nhân viên khách sạn và bên quản trị thanh toán đều liên quan.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 2,
        "question": 15
      },
      "stemVi": "Những ai là bên liên quan (stakeholder) của phần mềm quản lý khách sạn?",
      "optionsVi": [
        "Quản trị viên hệ thống thanh toán, vì họ nêu yêu cầu về dịch vụ thanh toán.",
        "Quản lý khách sạn, vì họ đưa ra yêu cầu cho phần mềm.",
        "Nhân viên khách sạn, vì họ mô tả các tính năng cần cho công việc hằng ngày.",
        "Tất cả những đối tượng nêu trên."
      ]
    },
    {
      "id": "exam231-16",
      "chapter": 5,
      "stem": "Mục đích chính của lược đồ use case là gì",
      "options": [
        "Biểu diễn cấu trúc dữ liệu",
        "Biễu diễn các quan hệ giữa các đối tượng",
        "Mô tả chức năng của hệ thống từ góc nhìn người dùng",
        "Mô tả quy trình nghiệp"
      ],
      "answer": 2,
      "answerOrigin": "source",
      "explanation": "Sơ đồ ca sử dụng cho biết từng tác nhân có thể làm gì với hệ thống để đạt mục tiêu của mình.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 2,
        "question": 16
      },
      "stemVi": "Mục đích chính của sơ đồ ca sử dụng (use case) là gì?",
      "optionsVi": [
        "Biểu diễn cấu trúc dữ liệu",
        "Biểu diễn quan hệ giữa các đối tượng.",
        "Mô tả chức năng của hệ thống từ góc nhìn người dùng",
        "Mô tả quy trình nghiệp vụ."
      ]
    },
    {
      "id": "exam231-17",
      "chapter": 5,
      "stem": "Đâu là thành phần cơ bản nhất cửa sơ đồ hoạt động",
      "options": [
        "Hoạt động (Activity)",
        "Quyết định (Decision)",
        "Đồng thời (Concurrency)",
        "Kết thúc (End)"
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "Các hoạt động mô tả công việc cần thực hiện. Điểm quyết định và các thanh tách, đồng bộ cho biết quy trình đi qua những công việc ấy như thế nào.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 2,
        "question": 17
      },
      "stemVi": "Thành phần cơ bản nhất của sơ đồ hoạt động là gì?",
      "optionsVi": [
        "Hoạt động (Activity)",
        "Quyết định (Decision)",
        "Đồng thời (Concurrency)",
        "Kết thúc (End)"
      ]
    },
    {
      "id": "exam231-18",
      "chapter": 10,
      "stem": "Trong tích hợp liên tục và chuyển giao liên tục (CI/CD), CD là _____",
      "options": [
        "Tự động chuyển giao mã nguồn đã hoàn thành tới môi trường kiểm thử và triển khai",
        "Tự động chuyển giao mã nguồn đã hoàn thành tới môi trường kiểm thử và phát triển",
        "Chuyển giao nhanh chóng mã nguồn đến các môi trường phát triển",
        "Chuyển giao nhanh chóng mã nguồn đến các môi trường triển khai"
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "Chuyển giao liên tục tự động hóa các bước kiểm tra và chuẩn bị để phần mềm luôn sẵn sàng phát hành. Nếu mọi thay đổi đạt yêu cầu đều tự động được đưa vào môi trường thực tế, đó là triển khai liên tục (Continuous Deployment).",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 3,
        "question": 18
      },
      "stemVi": "Trong CI/CD, chuyển giao liên tục (Continuous Delivery) là gì?",
      "optionsVi": [
        "Tự động chuyển giao mã nguồn đã hoàn thành tới môi trường kiểm thử và triển khai",
        "Tự động chuyển giao mã nguồn đã hoàn thành tới môi trường kiểm thử và phát triển",
        "Chuyển giao nhanh chóng mã nguồn đến các môi trường phát triển",
        "Chuyển giao nhanh chóng mã nguồn đến các môi trường triển khai"
      ]
    },
    {
      "id": "exam231-19",
      "chapter": 8,
      "stem": "Điều nào sau đây là đúng trong kiểm thử trường hợp sử dụng (use-case)",
      "options": [
        "Tạo các test-case bằng cách sử dụng tất cả các luồng (flows) (bình thường- normal, ngoại lệ - exception, thay thế - alternative) trong kịch bản trường hợp sử dụng (use-case)",
        "Tạo tất cả các dữ liệu kiểm thử (test-data) một cách ngẫu nhiên",
        "Thực thi luồng chính (main flow) của trường hợp sử dụng (use-case) để xác nhận tính chính xác của trường hợp sử dụng.",
        "Tất cả các câu trả lời đều đúng"
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "Ngoài luồng chính, cần kiểm tra cả luồng thay thế và ngoại lệ. Ví dụ, khi thử thanh toán, hãy xét cả trường hợp giao dịch thành công, bị từ chối hoặc hết thời gian chờ.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 3,
        "question": 19
      },
      "stemVi": "Khi kiểm thử dựa trên ca sử dụng (use-case testing), cách làm nào đúng?",
      "optionsVi": [
        "Tạo ca kiểm thử cho luồng chính, luồng thay thế và luồng ngoại lệ của kịch bản.",
        "Tạo ngẫu nhiên toàn bộ dữ liệu kiểm thử.",
        "Chạy luồng chính để xác nhận ca sử dụng hoạt động đúng.",
        "Tất cả các câu trả lời đều đúng"
      ]
    },
    {
      "id": "exam231-20",
      "chapter": 5,
      "stem": "Trong một State-Chart Diagram, khi nói về các trạng thái duy nhất, điều nào sau đây đúng?",
      "options": [
        "Mỗi trạng thái luôn có tên gọi duy nhất và không bao giờ trùng lặp.",
        "Trạng thái có thể trùng tên nếu chúng thuộc về các phạm vi khác nhau.",
        "Một trạng thái có thể xuất hiện nhiều lần trong cùng một region",
        "Tất cả trạng thái phải liên tục trực tiếp với trạng thái khởi đầu"
      ],
      "answer": 1,
      "answerOrigin": "source",
      "explanation": "Tên trạng thái cần phân biệt trong phạm vi tương ứng. Các trạng thái thuộc các phạm vi hoặc composite state khác nhau có thể có tên giống nhau.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 3,
        "question": 20
      },
      "stemVi": "Trong sơ đồ trạng thái, quy tắc nào đúng về việc đặt tên trạng thái?",
      "optionsVi": [
        "Mỗi trạng thái luôn có tên gọi duy nhất và không bao giờ trùng lặp.",
        "Trạng thái có thể trùng tên nếu chúng thuộc về các phạm vi khác nhau.",
        "Một trạng thái có thể xuất hiện nhiều lần trong cùng một region",
        "Mọi trạng thái đều phải nối trực tiếp với trạng thái ban đầu."
      ]
    },
    {
      "id": "exam231-21",
      "chapter": 5,
      "stem": "Làm thế nào để mô tả một kịch bản trong đó trạng thái của một đối tượng thay đổi theo thời gian trong sơ đồ trình bày",
      "options": [
        "Multiple lifeness for the project",
        "Different activation bars on the same lifeline",
        "Changing the label of the object",
        "Using a note"
      ],
      "answer": null,
      "answerOrigin": "source-disputed",
      "explanation": "Đề gốc chọn B, nhưng thanh thực thi cho biết lúc đối tượng đang xử lý một thao tác. Để thể hiện điều kiện về trạng thái tại một thời điểm trên đường sống, có thể dùng ràng buộc trạng thái (state invariant). Các lựa chọn không có ký hiệu này.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 3,
        "question": 21
      },
      "sourceAnswer": 1,
      "stemVi": "Trong sơ đồ tuần tự, làm thế nào để mô tả trạng thái của một đối tượng thay đổi theo thời gian?",
      "optionsVi": [
        "Vẽ nhiều đường sống cho đối tượng.",
        "Vẽ nhiều thanh thực thi trên cùng một đường sống.",
        "Thay đổi nhãn của đối tượng.",
        "Dùng ghi chú."
      ]
    },
    {
      "id": "exam231-22",
      "chapter": 5,
      "stem": "Trong sơ đồ trình tự, ký hiệu nào đại diện cho sự lựa chọn giữa các luồng thông điệp khác nhau?",
      "options": [
        "Alternative Combined Fragment",
        "Activation Bar",
        "Lifeline",
        "Loop Fragment"
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "Khung alt chứa nhiều nhánh. Điều kiện của từng nhánh quyết định nhánh nào được thực hiện. Khung loop dùng để lặp lại một luồng.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 3,
        "question": 22
      },
      "stemVi": "Trong sơ đồ tuần tự, ký hiệu nào cho phép chọn một trong các luồng thông điệp?",
      "optionsVi": [
        "Khung lựa chọn (alt).",
        "Thanh thực thi (activation bar).",
        "Đường sống (lifeline).",
        "Khung lặp (loop)."
      ]
    },
    {
      "id": "exam231-23",
      "chapter": 3,
      "stem": "Nguyên tắc nào sau đây là mô hình phát triển phần mềm Agile?",
      "options": [
        "Tài liệu phần mềm phải đầy đủ và toàn diện",
        "Đàm phán hợp đồng",
        "Tuân thủ theo kế hoạch",
        "Thích ứng với sự thay đổi"
      ],
      "answer": 3,
      "answerOrigin": "source",
      "explanation": "Agile coi trọng khả năng đáp ứng thay đổi qua phản hồi và phát triển tăng dần. Kế hoạch, tài liệu và hợp đồng vẫn có vai trò tùy bối cảnh.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 3,
        "question": 23
      },
      "stemVi": "Giá trị nào sau đây được Agile ưu tiên?",
      "optionsVi": [
        "Tài liệu phần mềm phải đầy đủ và toàn diện",
        "Đàm phán hợp đồng",
        "Tuân thủ theo kế hoạch",
        "Thích ứng với sự thay đổi"
      ]
    },
    {
      "id": "exam231-24",
      "chapter": 5,
      "stem": "Chọn câu trả lời đúng nhất về biểu đồ tuần tự trong hình sau đây:",
      "options": [
        "Tác vụ “invokeA” thuộc về thành phần Center",
        "Tác vụ “selfZ” được bắt đầu sau khi kết thúc tác vụ “getB”",
        "“infoA” là kết quả trả về của tác vụ “invokeA”",
        "Tất cả câu trả lời trên đều đúng"
      ],
      "answer": 3,
      "answerOrigin": "source",
      "explanation": "Center nhận lời gọi invokeA, gọi getB, nhận dataB rồi thực hiện selfZ. Cuối cùng, Center trả infoA cho Front. Cả ba nhận định đều khớp với trình tự này.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 3,
        "question": 24
      },
      "image": "assets/figures/exam231-007.png",
      "stemVi": "Nhận định nào đúng nhất về sơ đồ tuần tự dưới đây?",
      "optionsVi": [
        "Tác vụ “invokeA” thuộc về thành phần Center",
        "Tác vụ “selfZ” được bắt đầu sau khi kết thúc tác vụ “getB”",
        "“infoA” là kết quả trả về của tác vụ “invokeA”",
        "Tất cả câu trả lời trên đều đúng"
      ]
    },
    {
      "id": "exam231-25",
      "chapter": 3,
      "stem": "Trong mô hình Agile, user story là gì ?",
      "options": [
        "Báo cáo lỗi từ người dùng",
        "Mô tả ngắn gọn về một tính năng từ góc nhìn của người dùng",
        "Hướng dẫn sử dụng chi tiết cho người dùng",
        "Tiểu sử người dung"
      ],
      "answer": 1,
      "answerOrigin": "source",
      "explanation": "User story là mô tả ngắn tính năng từ góc nhìn của người dùng, thường nêu vai trò, nhu cầu và giá trị. Nó cần được trao đổi và có tiêu chí chấp nhận.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 3,
        "question": 25
      },
      "stemVi": "Trong Agile, câu chuyện người dùng (user story) là gì?",
      "optionsVi": [
        "Báo cáo lỗi từ người dùng",
        "Mô tả ngắn gọn về một tính năng từ góc nhìn của người dùng",
        "Hướng dẫn sử dụng chi tiết cho người dùng",
        "Tiểu sử người dùng."
      ]
    },
    {
      "id": "exam231-26",
      "chapter": 5,
      "stem": "Một fragment kết hợp “break” trong sơ đồ trình tự làm gì?",
      "options": [
        "Làm gián đoạn và kết thúc luồng kiểm soát.",
        "Đại diện cho một ngoại lệ.",
        "Phá vỡ vòng lặp.",
        "Chia chuỗi thành các đường dẫn song song."
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "Khi điều kiện của break được thỏa mãn, hệ thống thực hiện các bước trong khung rồi bỏ qua phần còn lại của tương tác bao quanh khung đó.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 3,
        "question": 26
      },
      "stemVi": "Trong sơ đồ tuần tự, khung kết hợp có nhãn break dùng để làm gì?",
      "optionsVi": [
        "Làm gián đoạn và kết thúc luồng kiểm soát.",
        "Đại diện cho một ngoại lệ.",
        "Phá vỡ vòng lặp.",
        "Chia chuỗi thành các đường dẫn song song."
      ]
    },
    {
      "id": "exam231-27",
      "chapter": 6,
      "stem": "Kiến trúc nào? Giả sử chúng ta chỉ có các kiến trúc dưới đây cho ứng dụng quản lý tiền dành cho sinh viên chạy trên thiết bị di động, kiến trúc nào là sự lựa chọn tốt nhất?",
      "options": [
        "Client-server, mỗi client là một trạm tính toán và server cung cấp và thu thập dữ liệu; tối đa hoá tính toán cho client.",
        "Complier: Cho phép biên dịch dữ liệu và các kết quả tính toán.",
        "MVC: Model-View-Controller.",
        "Repository: Các thành phần dữ liệu và lõi (kernel) có thể nằm trong kho lưu trữ (repository) và các hệ thống con khác có thể được tách ra."
      ],
      "answer": 2,
      "answerOrigin": "source",
      "explanation": "MVC tách dữ liệu quản lý chi tiêu, giao diện di động và xử lý tương tác. Trong các lựa chọn được đưa ra, nó phù hợp để tổ chức ứng dụng này.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 4,
        "question": 27
      },
      "stemVi": "Kiến trúc nào phù hợp nhất cho ứng dụng quản lý chi tiêu của sinh viên trên điện thoại?",
      "optionsVi": [
        "Máy khách – máy chủ. Máy khách thực hiện phần lớn phép tính, còn máy chủ cung cấp và thu thập dữ liệu.",
        "Trình biên dịch (compiler). Biên dịch dữ liệu và kết quả tính toán.",
        "MVC (Model–View–Controller).",
        "Kho dùng chung (repository). Dữ liệu và thành phần lõi có thể nằm trong kho, các hệ thống con khác có thể tách riêng."
      ]
    },
    {
      "id": "exam231-28",
      "chapter": 2,
      "stem": "Ý kiến nào sau đây sai trong quy trình phần mềm",
      "options": [
        "Tất cả các quy trình phần mềm bao gồm các hoạt động cơ bản: đặc tả, phát triển, xác nhận và cải tiến.",
        "Trong mô hình thác nước, giai đoạn trước nên hoàn thành trước khi bắt đầu giai đoạn tiếp theo.",
        "Quy trình phát triển tiến hoá (incremental) cho phép các hoạt động kỹ thuật phần mềm cơ bản như đặc tả, phát triển và xác nhận được thực hiện lặp đi lặp lại.",
        "Trong quy định phát triển tiến hoá (incremental), chỉ sản phẩm cuối cùng mới được bàn giao cho khách hàng."
      ],
      "answer": 3,
      "answerOrigin": "source",
      "explanation": "Phát triển tăng dần cho phép bàn giao nhiều phiên bản. Khách hàng có thể dùng các chức năng đã hoàn thành trong lúc nhóm tiếp tục phát triển phần còn lại.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 4,
        "question": 28
      },
      "stemVi": "Nhận định nào sai về quy trình phát triển phần mềm?",
      "optionsVi": [
        "Mọi quy trình phần mềm đều có bốn hoạt động cơ bản gồm đặc tả, phát triển, xác nhận và tiến hóa.",
        "Trong mô hình thác nước, giai đoạn trước nên hoàn thành trước khi bắt đầu giai đoạn tiếp theo.",
        "Trong mô hình tăng dần (incremental), các hoạt động đặc tả, phát triển và xác nhận có thể lặp lại nhiều lần.",
        "Trong mô hình tăng dần, khách hàng chỉ nhận được sản phẩm cuối cùng."
      ]
    },
    {
      "id": "exam231-29",
      "chapter": 5,
      "stem": "Chọn câu trả lời đúng nhất về biểu đồ tuần tự trong hình sau đây:",
      "options": [
        "Tác vụ “forU” thuộc về thành phần Back.",
        "Tác vụ “invokeA” được bắt đầu khi thực hiện tác vụ “doX”.",
        "Tác vụ “forU” được gọi bởi thành phần Back đến Center.",
        "Tất cả các câu trả lời trên đều đúng."
      ],
      "answer": 1,
      "answerOrigin": "source",
      "explanation": "Front gọi invokeA khi đang thực hiện doX. Hãy nhìn đầu mũi tên để xác định bên nhận và thanh thực thi để biết thao tác nào đang diễn ra.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 4,
        "question": 29
      },
      "image": "assets/figures/exam231-009.png",
      "stemVi": "Nhận định nào đúng nhất về sơ đồ tuần tự dưới đây?",
      "optionsVi": [
        "Tác vụ “forU” thuộc về thành phần Back.",
        "Tác vụ “invokeA” được bắt đầu khi thực hiện tác vụ “doX”.",
        "Tác vụ “forU” được gọi bởi thành phần Back đến Center.",
        "Tất cả các câu trả lời trên đều đúng."
      ]
    },
    {
      "id": "exam231-30",
      "chapter": 5,
      "stem": "Chọn phát biểu đúng về kịch bản sử dụng",
      "options": [
        "Trường Actor là không bắt buộc.",
        "Không được để trống trường tiền điều kiện và hậu điều kiện (pre-condition và post-condition)",
        "Chỉ có thể có một trong 2 trường: Exception Flow hoặc Alternative Flow trong một kịch bản.",
        "Không thể miêu tả nonfunctional trong kịch bản sử dụng."
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "Trường Actor trong mẫu mô tả use case có thể không bắt buộc ở trường hợp kích hoạt tự động. Tiền/hậu điều kiện có thể trống khi không có điều kiện bổ sung và use case có thể có cả luồng thay thế lẫn ngoại lệ.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 4,
        "question": 30
      },
      "stemVi": "Nhận định nào đúng về kịch bản sử dụng?",
      "optionsVi": [
        "Trường Actor là không bắt buộc.",
        "Không được để trống tiền điều kiện và hậu điều kiện.",
        "Mỗi kịch bản chỉ được có một trong hai loại luồng, hoặc ngoại lệ hoặc thay thế.",
        "Không thể mô tả yêu cầu phi chức năng trong kịch bản sử dụng."
      ]
    },
    {
      "id": "exam231-31",
      "chapter": 4,
      "stem": "Sau đây là các yêu cầu đối với hệ thống quản lý nhà hàng: (1) Hệ thống phải được vận hành trên hệ điều hành Windows 10; (2) Hệ thống phải khả dụng từ 8h30 đến 23h hằng ngày; (3) Hệ thống cho phép khách hàng đặt bàn vào một thời điểm cụ thể; (4) Hệ thống sẽ gửi báo cáo hằng tuần cho người quản lý vào cuối mỗi tuần. Theo thứ tự từ 1 đến 4, yêu cầu nào là yêu cầu chức năng (F) hay yêu cầu phi chức năng (NF)?",
      "options": [
        "F-F-F-F.",
        "NF-NF-NF-NF.",
        "NF-NF-F-F.",
        "NF-F-NF-F."
      ],
      "answer": 2,
      "answerOrigin": "source",
      "explanation": "Nền tảng Windows và khoảng thời gian khả dụng là ràng buộc phi chức năng. Đặt bàn và gửi báo cáo là dịch vụ chức năng, nên thứ tự là NF-NF-F-F.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 4,
        "question": 31
      },
      "stemVi": "Hãy phân loại lần lượt bốn yêu cầu của hệ thống quản lý nhà hàng thành yêu cầu chức năng (F) hoặc phi chức năng (NF).\n(1) Chạy trên Windows 10.\n(2) Hoạt động từ 8 giờ 30 đến 23 giờ mỗi ngày.\n(3) Cho phép khách đặt bàn vào một thời điểm cụ thể.\n(4) Gửi báo cáo cho quản lý vào cuối mỗi tuần.",
      "optionsVi": [
        "F-F-F-F.",
        "NF-NF-NF-NF.",
        "NF-NF-F-F.",
        "NF-F-NF-F."
      ]
    },
    {
      "id": "exam231-32",
      "chapter": 4,
      "stem": "Phát biểu nào sau đây KHÔNG ĐÚNG về yêu cầu chức năng và yêu cầu phi chức năng",
      "options": [
        "Một yêu cầu phi chức năng có thể tạo ra một số yêu cầu chức năng liên quan.",
        "Các yêu cầu phi chức năng có thể được cải cách thành các yêu cầu chức năng.",
        "Các yêu cầu phi chức năng có thể ảnh hưởng đến kiến trúc tổng thể của một hệ thống",
        "Yêu cầu chức năng mô tả chức năng hoặc dịch vụ hệ thống."
      ],
      "answer": 1,
      "answerOrigin": "source",
      "explanation": "NFR có thể sinh ra các chức năng hỗ trợ nhưng không vì thế đổi hoàn toàn thành FR. Ví dụ yêu cầu bảo mật có thể dẫn đến chức năng xác thực nhưng vẫn cần các tiêu chí bảo mật riêng.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 4,
        "question": 32
      },
      "stemVi": "Nhận định nào sai về yêu cầu chức năng và yêu cầu phi chức năng?",
      "optionsVi": [
        "Một yêu cầu phi chức năng có thể tạo ra một số yêu cầu chức năng liên quan.",
        "Có thể chuyển các yêu cầu phi chức năng thành yêu cầu chức năng.",
        "Các yêu cầu phi chức năng có thể ảnh hưởng đến kiến trúc tổng thể của một hệ thống",
        "Yêu cầu chức năng mô tả chức năng hoặc dịch vụ hệ thống."
      ]
    },
    {
      "id": "exam231-33",
      "chapter": 7,
      "stem": "Trong mô tả sau, có thể định nghĩa những lớp đối tượng nào? \"Trường đại học sẽ xây dựng một hệ thống khuôn viên thông minh (SCS) nhằm hỗ trợ giảng viên và người học. Vào năm 2023, hệ thống này dành cho các giảng đường (lecture halls), để điều khiển cửa ra vào (doors), đèn (light), quạt (fan), hệ thống âm thanh (sound system), máy chiếu (projector) và camera tự động dựa trên lịch trình của phòng (room schedule) và phát hiện ra con người.\"",
      "options": [
        "LectureHall, Door, Light, Fan, SoundSystem, Projector, Camera, RoomSchedule.",
        "LectureHall, Door, Light, Fan, SoundSystem, Projector, Camera, RoomSchedule, HumanDetectingService.",
        "Door, Light, Fan, SoundSystem, Projector, Camera.",
        "Đáp án khác."
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "Hệ thống cần quản lý giảng đường, từng loại thiết bị và lịch phòng. Phát hiện người là một hoạt động. Mô tả chưa bắt buộc phải tách hoạt động này thành một lớp dịch vụ riêng.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 4,
        "question": 33
      },
      "stemVi": "Năm 2023, một trường đại học xây dựng hệ thống khuôn viên thông minh. Hệ thống tự động điều khiển cửa, đèn, quạt, âm thanh, máy chiếu và camera trong giảng đường dựa vào lịch sử dụng phòng và việc có người trong phòng hay không. Có thể xác định những lớp đối tượng nào?",
      "optionsVi": [
        "LectureHall, Door, Light, Fan, SoundSystem, Projector, Camera, RoomSchedule.",
        "LectureHall, Door, Light, Fan, SoundSystem, Projector, Camera, RoomSchedule, HumanDetectingService.",
        "Door, Light, Fan, SoundSystem, Projector, Camera.",
        "Đáp án khác."
      ]
    },
    {
      "id": "exam231-34",
      "chapter": 4,
      "stem": "Mục đích chính của tài liệu đặc tả yêu cầu phần mềm Software Requirement Specification là gì ?",
      "options": [
        "Mô tả chức năng và các ràng buộc của phần mềm",
        "Cung cấp mô tả chi tiết về mục đích, các tính năng, chức năng và các khía cạnh khác của phần mềm.",
        "Để phân tích ngân sách cho dự án phần mềm.",
        "Dùng để phát triển hướng dẫn sử dụng cho sản phẩm phần mềm"
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "SRS mô tả các dịch vụ/chức năng và ràng buộc mà phần mềm cần thỏa. Đây là cơ sở thống nhất yêu cầu và đánh giá sản phẩm.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 5,
        "question": 34
      },
      "stemVi": "Mục đích chính của tài liệu đặc tả yêu cầu phần mềm (SRS) là gì?",
      "optionsVi": [
        "Mô tả chức năng và các ràng buộc của phần mềm",
        "Cung cấp mô tả chi tiết về mục đích, các tính năng, chức năng và các khía cạnh khác của phần mềm.",
        "Để phân tích ngân sách cho dự án phần mềm.",
        "Dùng để phát triển hướng dẫn sử dụng cho sản phẩm phần mềm"
      ]
    },
    {
      "id": "exam231-35",
      "chapter": 5,
      "stem": "Trong một State-Chart Diagram, ý nào sau đây đúng?",
      "options": [
        "Bất kỳ quá trình chuyển đổi nào cũng phải có một sự kiện.",
        "Có thể có một số hành động được xác định bên trong trạng thái, ví dụ như những hành động được thực hiện khi tiến vào trạng thái.",
        "Trong một số trường hợp, có một điểm chuyển tiếp không đến nơi nào.",
        "Tên của các trạng thái nói chung là tính từ."
      ],
      "answer": null,
      "answerOrigin": "source-disputed",
      "explanation": "Đề gốc chọn C, nhưng mũi tên chuyển trạng thái cần có đích hợp lệ. Phương án B có cơ sở vì có thể quy định hành động khi vào trạng thái, trong lúc ở trạng thái đó hoặc khi rời đi.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 5,
        "question": 35
      },
      "sourceAnswer": 2,
      "stemVi": "Nhận định nào đúng về sơ đồ trạng thái?",
      "optionsVi": [
        "Bất kỳ quá trình chuyển đổi nào cũng phải có một sự kiện.",
        "Có thể có một số hành động được xác định bên trong trạng thái, ví dụ như những hành động được thực hiện khi tiến vào trạng thái.",
        "Trong một số trường hợp, có một điểm chuyển tiếp không đến nơi nào.",
        "Tên của các trạng thái nói chung là tính từ."
      ]
    },
    {
      "id": "exam231-36",
      "chapter": 6,
      "stem": "Ý nào sau đây KHÔNG được chấp nhận trong quyết định về kiến trúc phần mềm (Software Architecture)?",
      "options": [
        "Sử dụng các thành phần quan trọng và không thể thay thế để làm cho hệ thống ổn định nhằm tăng khả năng bảo trì.",
        "Bản địa hóa các tính năng quan trọng về an toàn trong một số ít các hệ thống con để tăng cường an toàn.",
        "Bảo mật các thành phần quan trọng để bảo mật.",
        "Các thành phần quan trọng nên được triển khai trên cùng một máy thay vì phân tán khắp mạng để có hiệu suất tốt hơn."
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "Khả năng bảo trì cần các thành phần dễ thay thế, giao diện rõ và phụ thuộc hợp lý. Dùng thành phần quan trọng nhưng không thể thay thế thường làm thay đổi và bảo trì khó hơn.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 5,
        "question": 36
      },
      "stemVi": "Quyết định kiến trúc nào sau đây không hợp lý?",
      "optionsVi": [
        "Sử dụng các thành phần quan trọng và không thể thay thế để làm cho hệ thống ổn định nhằm tăng khả năng bảo trì.",
        "Tập trung các chức năng quan trọng về an toàn vào một số ít hệ thống con để dễ kiểm soát nguy cơ.",
        "Bảo vệ các thành phần quan trọng để tăng tính bảo mật.",
        "Đặt các thành phần quan trọng trên cùng một máy để tăng hiệu năng, thay vì phân tán chúng trên mạng."
      ]
    },
    {
      "id": "exam231-37",
      "chapter": 7,
      "stem": "Cho 4 phát biểu sau (A) Các mẫu thiết kế phần mềm không tuân theo khái niệm tái sử dụng phần mềm. (B) Mẫu thiết kế phần mềm là giải pháp cho một vấn đề xảy ra nhiều lần trong nhiều bối cảnh khác nhau. (C) Mẫu observer (quan sát) xác định mối quan hệ phụ thuộc một-nhiều (One-to-many) giữa các đối tượng để khi một đối tượng thay đổi trạng thái, tất cả các đối tượng phụ thuộc đều được thông báo. (D): Aggregation là một loại quan hệ trong sơ đồ lớp (class diagram)",
      "options": [
        "(B), (C) đúng ; (A), (D) sai.",
        "(A), (B) đúng ; (C), (D) sai.",
        "(C), (D) đúng ; (A), (B) sai.",
        "(A), (D) đúng ; (B), (C) sai."
      ],
      "answer": null,
      "answerOrigin": "source-disputed",
      "explanation": "Đề gốc chọn phương án đầu tiên. Tuy nhiên, nhận định D cũng đúng vì kết tập là một quan hệ trong sơ đồ lớp. B, C và D đúng, chỉ A sai. Không có phương án nào khớp hoàn toàn.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 5,
        "question": 37
      },
      "sourceAnswer": 0,
      "stemVi": "Những nhận định nào sau đây đúng?\n(A) Mẫu thiết kế không tuân theo nguyên lý tái sử dụng phần mềm.\n(B) Mẫu thiết kế mô tả giải pháp cho một vấn đề lặp lại trong nhiều bối cảnh.\n(C) Trong mẫu Observer, khi một đối tượng thay đổi trạng thái, tất cả đối tượng phụ thuộc vào nó đều được thông báo.\n(D) Kết tập (aggregation) là một loại quan hệ trong sơ đồ lớp.",
      "optionsVi": [
        "B và C đúng. A và D sai.",
        "A và B đúng. C và D sai.",
        "C và D đúng. A và B sai.",
        "A và D đúng. B và C sai."
      ]
    },
    {
      "id": "exam231-38",
      "chapter": 10,
      "stem": "Sự khác biệt giữa kiến trúc Monolithic và kiến trúc Microservices là gì?",
      "options": [
        "Monolithic là một dịch vụ đơn lẻ, lớn và phức tạp, trong khi kiến trúc Microservices là các dịch vụ nhỏ, độc lập.",
        "Monolithic là một dịch vụ đơn lẻ, nhỏ và đơn giản, trong khi kiến trúc Microservices là những dịch vụ lớn và phức tạp.",
        "Monolithic là một dịch vụ đơn lẻ, lớn và đơn giản, trong khi kiến trúc Microservices là những dịch vụ lớn và độc lập.",
        "Tất cả đều sai."
      ],
      "answer": 0,
      "answerOrigin": "source",
      "explanation": "Ứng dụng nguyên khối thường được đóng gói và triển khai như một đơn vị. Với kiến trúc vi dịch vụ, từng dịch vụ có thể được triển khai độc lập và giao tiếp với dịch vụ khác qua giao diện đã thống nhất.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 5,
        "question": 38
      },
      "stemVi": "Kiến trúc nguyên khối (monolithic) khác kiến trúc vi dịch vụ (microservices) ở điểm nào?",
      "optionsVi": [
        "Monolithic là một dịch vụ đơn lẻ, lớn và phức tạp, trong khi kiến trúc Microservices là các dịch vụ nhỏ, độc lập.",
        "Monolithic là một dịch vụ đơn lẻ, nhỏ và đơn giản, trong khi kiến trúc Microservices là những dịch vụ lớn và phức tạp.",
        "Monolithic là một dịch vụ đơn lẻ, lớn và đơn giản, trong khi kiến trúc Microservices là những dịch vụ lớn và độc lập.",
        "Tất cả đều sai."
      ]
    },
    {
      "id": "exam231-39",
      "chapter": 5,
      "stem": "Use-case scenario là gì ?",
      "options": [
        "Một đối tượng trong hệ thống.",
        "Một kịch bản mô tả cách hệ thống tương tác với người dùng hoặc các thành phần khác.",
        "Một hành động cụ thể trong hệ thống",
        "Một hành động trong hệ thống"
      ],
      "answer": 1,
      "answerOrigin": "source",
      "explanation": "Use-case scenario mô tả một cách cụ thể mà tác nhân và hệ thống tương tác để đạt mục tiêu, gồm điều kiện bắt đầu và chuỗi bước hay nhánh liên quan.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 5,
        "question": 39
      },
      "stemVi": "Kịch bản sử dụng (use-case scenario) là gì?",
      "optionsVi": [
        "Một đối tượng trong hệ thống.",
        "Một kịch bản mô tả cách hệ thống tương tác với người dùng hoặc các thành phần khác.",
        "Một hành động cụ thể trong hệ thống",
        "Một hành động trong hệ thống"
      ]
    },
    {
      "id": "exam231-40",
      "chapter": 7,
      "stem": "Đâu là tên gọi hay cho phương thức truy xuất dữ liệu từ nguồn (retrieving data from a source)?",
      "options": [
        "RetrivingDataFromSource",
        "retrivingDataFromSource",
        "retriveDataFromSource",
        "Tất cả câu trả lời trên đều là tên gọi tuyệt vời"
      ],
      "answer": 2,
      "answerOrigin": "source",
      "explanation": "Tên phương thức nên bắt đầu bằng động từ và viết theo kiểu lowerCamelCase. Đề chọn retriveDataFromSource vì đúng cấu trúc đặt tên. Khi viết mã, hãy dùng đúng chính tả là retrieveDataFromSource.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 5,
        "question": 40
      },
      "stemVi": "Tên nào phù hợp nhất cho phương thức lấy dữ liệu từ một nguồn?",
      "optionsVi": [
        "RetrivingDataFromSource",
        "retrivingDataFromSource",
        "retriveDataFromSource",
        "Cả ba tên đều phù hợp."
      ]
    },
    {
      "id": "exam231-41",
      "chapter": 1,
      "stem": "Làm thế nào để đo lường khả năng bảo trì (maintainability) phần mềm?",
      "options": [
        "Theo số lượng người dùng",
        "Theo tần suất cập nhật",
        "Theo mức độ dễ dàng dễ dàng sửa đổi, thích ứng và nâng cấp phần mềm",
        "Theo tốc độ của phần mềm"
      ],
      "answer": 2,
      "answerOrigin": "source",
      "explanation": "Maintainability phản ánh mức dễ phân tích, sửa lỗi, điều chỉnh và nâng cấp phần mềm. Số người dùng hoặc tốc độ thực thi không trực tiếp đo thuộc tính này.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 5,
        "question": 41
      },
      "stemVi": "Tiêu chí nào phản ánh khả năng bảo trì (maintainability) của phần mềm?",
      "optionsVi": [
        "Theo số lượng người dùng",
        "Theo tần suất cập nhật",
        "Mức độ dễ dàng khi sửa đổi, điều chỉnh và nâng cấp phần mềm.",
        "Theo tốc độ của phần mềm"
      ]
    },
    {
      "id": "exam231-42",
      "chapter": 5,
      "stem": "“Actor” trong lược đồ use case đại diện cho:",
      "options": [
        "Một thành phần phần cứng trong hệ thống.",
        "Một đối tượng tham gia vào một chức năng cụ thể.",
        "Một đối tượng không thể thực hiện thao tác.",
        "Một biểu đồ chức năng của hệ thống."
      ],
      "answer": 1,
      "answerOrigin": "source",
      "explanation": "Actor là một vai trò bên ngoài hệ thống tương tác với các use case. Vai trò đó có thể do người dùng, hệ thống khác hoặc thiết bị bên ngoài đảm nhiệm.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 6,
        "question": 42
      },
      "stemVi": "Trong sơ đồ ca sử dụng, tác nhân (actor) đại diện cho điều gì?",
      "optionsVi": [
        "Một thành phần phần cứng trong hệ thống.",
        "Một đối tượng tham gia vào một chức năng cụ thể.",
        "Một đối tượng không thể thực hiện thao tác.",
        "Một biểu đồ chức năng của hệ thống."
      ]
    },
    {
      "id": "exam231-43",
      "chapter": 5,
      "stem": "Đâu không phải là một loại “node” trong sơ đồ hoạt động?",
      "options": [
        "Action node.",
        "Control node.",
        "Object node.",
        "Message node."
      ],
      "answer": 3,
      "answerOrigin": "source",
      "explanation": "Sơ đồ hoạt động có nút hành động, nút điều khiển và nút đối tượng. Thông điệp thường xuất hiện trong các sơ đồ tương tác.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 6,
        "question": 43
      },
      "stemVi": "Ký hiệu nào không thuộc các loại nút cơ bản trong sơ đồ hoạt động?",
      "optionsVi": [
        "Nút hành động (action node).",
        "Nút điều khiển (control node).",
        "Nút đối tượng (object node).",
        "Nút thông điệp (message node)."
      ]
    },
    {
      "id": "exam231-44",
      "chapter": 4,
      "stem": "Yêu cầu chức năng so với yêu cầu phi chức năng? Sau đây là các yêu cầu cho ứng dụng quản lý sinh viên: (1) Ứng dụng cho phép sinh viên thanh toán học phí và các khoản phí khác; (2) Ứng dụng phải được cung cấp trên thiết bị Android và iOS; (3) Ứng dụng chỉ có thể được vận hành bằng tay trái hoặc tay phải; (4) Ứng dụng phải miễn phí. Theo thứ tự từ 1 đến 4, yêu cầu nào là yêu cầu chức năng (F), yêu cầu phi chức năng (NF) hoặc không phải là một yêu cầu ứng dụng/phần mềm (NR)?",
      "options": [
        "F-F-F-NR.",
        "F-NF-NR-F.",
        "F-NF-NF-F.",
        "F-NF-NF-NR."
      ],
      "answer": 3,
      "answerOrigin": "source",
      "explanation": "Thanh toán là chức năng. Hệ điều hành và khả năng thao tác bằng một tay là hai ràng buộc. Theo cách phân loại của môn học, miễn phí là điều kiện kinh doanh. Thứ tự là F–NF–NF–NR.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 6,
        "question": 44
      },
      "stemVi": "Hãy phân loại các yêu cầu của ứng dụng quản lý sinh viên theo thứ tự từ 1 đến 4. Dùng F cho yêu cầu chức năng, NF cho yêu cầu phi chức năng và NR cho điều kiện ngoài phạm vi phần mềm.\n(1) Cho phép sinh viên thanh toán học phí và các khoản phí khác.\n(2) Chạy trên Android và iOS.\n(3) Dùng được bằng một tay, trái hoặc phải.\n(4) Miễn phí.",
      "optionsVi": [
        "F-F-F-NR.",
        "F-NF-NR-F.",
        "F-NF-NF-F.",
        "F-NF-NF-NR."
      ]
    },
    {
      "id": "exam231-45",
      "chapter": 7,
      "stem": "Giả sử rằng chúng ta đang phát triển một lớp các thuộc tính chung của phần mềm, phần mềm nào sau đây có thể được chấp nhận?",
      "options": [
        "Làm cho tất cả members đều nhìn thấy (visible).",
        "Làm cho tất cả members đều nhìn tĩnh (static).",
        "Làm cho tất cả members không nhìn thấy và cung cấp các chức năng truy cập public cho chúng.",
        "Tất cả các đáp án trên đều đúng."
      ],
      "answer": 2,
      "answerOrigin": "source",
      "explanation": "Đóng gói giúp lớp kiểm soát cách đọc và thay đổi dữ liệu của mình. Chỉ nên cung cấp các phương thức truy cập thực sự cần thiết. Chẳng hạn, một thuộc tính chỉ đọc sẽ không cần phương thức cập nhật.",
      "source": {
        "path": "Exam-45.pdf",
        "label": "Cuối kỳ 231 · Mã đề 1234",
        "page": 6,
        "question": 45
      },
      "stemVi": "Khi thiết kế một lớp chứa các thuộc tính dùng chung của phần mềm, cách tổ chức nào sau đây phù hợp?",
      "optionsVi": [
        "Cho phép bên ngoài truy cập trực tiếp mọi thành viên của lớp.",
        "Khai báo mọi thành viên của lớp là tĩnh (static).",
        "Ẩn các thành viên của lớp và cung cấp phương thức công khai (public) để truy cập chúng.",
        "Tất cả các đáp án trên đều đúng."
      ]
    }
  ],
  "exams": [
    {
      "id": "scan181",
      "title": "Đề 181 · Nhà thông minh",
      "path": "Exam-41.pdf",
      "questionIds": [],
      "kind": "written",
      "description": "Từ việc bật đèn bằng cảm biến, hãy xác định yêu cầu, thiết kế hệ thống và lập các ca kiểm thử. Lời giải là gợi ý để tự đối chiếu.",
      "written": [
        {
          "id": "scan181-written-1",
          "title": "Câu 1",
          "stem": "Nêu ít nhất 5 yêu cầu phi chức năng. Với mỗi yêu cầu, hãy cho biết bạn sẽ đo gì để kiểm tra. Không tính ví dụ trong đề về việc hỗ trợ Android từ phiên bản 4.0 và iOS từ phiên bản 9.",
          "answer": "Các con số dưới đây là ví dụ để luyện tập. Khi làm dự án, bạn cần thống nhất từng ngưỡng với bên đặt hàng.\n\n1. **Tốc độ phản hồi.** Khi mạng nội bộ có 50 thiết bị, ít nhất 95% lệnh điều khiển phải nhận được xác nhận trong vòng 2 giây.\n2. **Độ sẵn sàng.** Bộ điều khiển trung tâm hoạt động ít nhất 99,5% thời gian mỗi tháng. Thống nhất trước cách tính thời gian bảo trì.\n3. **Tính dễ sử dụng.** Ít nhất 9 trong 10 người dùng mới có thể bật đèn trong vòng 30 giây.\n4. **Dung lượng.** Tệp cài đặt trên thiết bị thử nghiệm có kích thước tối đa 50 MB.\n5. **Khả năng mở rộng.** Khi thêm một loại thiết bị, nhóm chỉ cần viết một bộ chuyển đổi (adapter). Toàn bộ kiểm thử điều khiển thiết bị cũ vẫn phải đạt.",
          "chapter": 4,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-41.pdf",
            "page": 2,
            "question": 1,
            "label": "Đề 181 · Nhà thông minh"
          }
        },
        {
          "id": "scan181-written-2",
          "title": "Câu 2",
          "stem": "Vẽ sơ đồ ca sử dụng (use case diagram) cho toàn hệ thống. Mô tả mỗi ca sử dụng trong 1–2 dòng.",
          "answer": "Trước tiên, xác định phạm vi. Nếu bạn thiết kế cả ứng dụng và phần mềm trên bộ điều khiển trung tâm, hãy vẽ chúng bên trong hệ thống. Bên ngoài là chủ nhà, các thiết bị và dịch vụ email.\n\n• **Xem thiết bị.** Chủ nhà xem danh sách và trạng thái hiện tại của từng thiết bị.\n• **Điều khiển.** Chủ nhà gửi lệnh và nhận kết quả từ thiết bị.\n• **Quản lý công tắc.** Chủ nhà thêm công tắc mới hoặc xóa công tắc cũ.\n• **Đặt quy tắc.** Chủ nhà chọn cảm biến, những đèn liên quan và hành động cần thực hiện khi có người.\n• **Điều khiển tự động.** Khi cảm biến báo có người, hệ thống thực hiện quy tắc đã đặt.\n• **Xem và nhận báo cáo.** Chủ nhà chọn khoảng thời gian để xem báo cáo. Dịch vụ email gửi báo cáo hằng tháng.",
          "chapter": 5,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-41.pdf",
            "page": 2,
            "question": 2,
            "label": "Đề 181 · Nhà thông minh"
          }
        },
        {
          "id": "scan181-written-3",
          "title": "Câu 3",
          "stem": "Liệt kê các thành phần chính trong kiến trúc phần mềm của hệ thống.",
          "answer": "Có thể chia hệ thống thành bốn nhóm theo công việc.\n\n• **Nhận yêu cầu.** Giao diện trên điện thoại và API của bộ điều khiển trung tâm nhận yêu cầu từ chủ nhà.\n• **Quản lý thiết bị.** Danh mục lưu thông tin thiết bị. Bộ điều khiển gửi lệnh qua bộ chuyển đổi riêng cho đèn, máy lạnh và cảm biến.\n• **Tự động hóa.** Bộ xử lý sự kiện nhận tín hiệu cảm biến và tra quy tắc để quyết định đèn nào cần bật hoặc tắt.\n• **Theo dõi sử dụng.** Bộ ghi nhật ký lưu các lần đổi trạng thái. Bộ lập báo cáo, bộ hẹn giờ và dịch vụ gửi email phối hợp để gửi báo cáo tháng. Kho dữ liệu lưu thiết bị, quy tắc và nhật ký.",
          "chapter": 6,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-41.pdf",
            "page": 2,
            "question": 3,
            "label": "Đề 181 · Nhà thông minh"
          }
        },
        {
          "id": "scan181-written-4",
          "title": "Câu 4",
          "stem": "Dùng các thành phần ở câu 3 để vẽ kiến trúc hệ thống. Chỉ dùng hình hộp và đường nối. Ghi trên mỗi đường nối hai thành phần trao đổi dữ liệu hoặc lệnh gì với nhau.",
          "answer": "Thử vẽ từng luồng rồi ghép các hộp có cùng tên. Ghi rõ phần nào chạy trên điện thoại, phần nào chạy trên bộ điều khiển trung tâm.\n\n• **Điều khiển trực tiếp.** Ứng dụng → API → bộ điều khiển → bộ chuyển đổi → thiết bị. Lệnh đi theo chiều này, còn kết quả xác nhận đi ngược lại.\n• **Điều khiển tự động.** Cảm biến → bộ xử lý sự kiện → bộ tra quy tắc → bộ điều khiển. Quy tắc cho biết cần gửi lệnh gì đến đèn nào.\n• **Báo cáo.** Khi trạng thái thay đổi, bộ ghi nhật ký lưu sự kiện vào kho dữ liệu. Đến kỳ, bộ hẹn giờ gọi bộ lập báo cáo để đọc nhật ký và chuyển báo cáo cho dịch vụ email.",
          "chapter": 6,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-41.pdf",
            "page": 2,
            "question": 4,
            "label": "Đề 181 · Nhà thông minh"
          }
        },
        {
          "id": "scan181-written-5",
          "title": "Câu 5",
          "stem": "Khi thiết kế chi tiết, bạn cần những lớp dữ liệu (entity class) nào?",
          "answer": "Đặt những thông tin chung vào lớp **Device** gồm mã, tên, vị trí, nhà sản xuất và trạng thái. Ba lớp con là LightSwitch (công tắc đèn), AirConditioner (máy lạnh) và MotionDetector (cảm biến chuyển động). Máy lạnh có thêm công suất, nhiệt độ hiện tại và nhiệt độ cài đặt. Cảm biến có thuộc tính cho biết có người hay không.\n\n**AutomationRule** liên kết cảm biến với các đèn và hành động tương ứng. **UsageRecord** lưu thời điểm bắt đầu và kết thúc mỗi lần sử dụng. **Report** xác định kỳ báo cáo. **HomeOwner** lưu địa chỉ email nhận báo cáo.",
          "chapter": 7,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-41.pdf",
            "page": 2,
            "question": 5,
            "label": "Đề 181 · Nhà thông minh"
          }
        },
        {
          "id": "scan181-written-6",
          "title": "Câu 6",
          "stem": "Vẽ sơ đồ lớp từ các lớp dữ liệu ở câu 5. Bổ sung các lớp xử lý nghiệp vụ và giao diện khi cần. Ghi rõ kiểu dữ liệu của thuộc tính và tham số, cũng như phạm vi truy cập (visibility) của thuộc tính và phương thức.",
          "answer": "Dùng dấu − cho thành phần riêng tư (private) và dấu + cho thành phần công khai (public).\n\n• Lớp trừu tượng Device có −id: String, −state: DeviceState và +setState(state: DeviceState): CommandResult. AirConditioner kế thừa Device và có thêm +setTemperature(value: float): CommandResult.\n• Mỗi AutomationRule gắn với một MotionDetector và một hoặc nhiều LightSwitch (1..*). Mỗi UsageRecord thuộc về một Device.\n• Giao diện HomeView gọi DeviceController qua +control(deviceId: String, command: Command): CommandResult. Lớp này tìm thiết bị bằng DeviceRepository.findById(id: String): Device rồi gửi lệnh qua DeviceAdapter.\n• Để xử lý tự động, EventProcessor nhận sự kiện qua +onMotion(sensorId: String, occupied: boolean): void và tra các quy tắc đang bật trong RuleRepository.",
          "chapter": 7,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-41.pdf",
            "page": 2,
            "question": 6,
            "label": "Đề 181 · Nhà thông minh"
          }
        },
        {
          "id": "scan181-written-7",
          "title": "Câu 7",
          "stem": "Chọn một chức năng khác đăng nhập và đăng xuất. Dùng các lớp ở câu 6 để mô tả chi tiết chức năng đó bằng một trong ba sơ đồ UML — tuần tự, hoạt động hoặc trạng thái.",
          "answer": "Ví dụ, vẽ sơ đồ tuần tự khi cảm biến phát hiện có người.\n\n1. MotionDetector gửi mã cảm biến và trạng thái có người cho EventProcessor qua onMotion().\n2. EventProcessor tìm các quy tắc đang bật trong RuleRepository. Nếu không có quy tắc nào phù hợp, luồng xử lý kết thúc.\n3. Với từng đèn được gán, EventProcessor gọi DeviceController.control() với mã đèn và lệnh cần thực hiện. Dùng khung **loop** để biểu diễn bước lặp.\n4. DeviceAdapter gửi lệnh tới công tắc. Dùng khung **alt** để tách hai kết quả. Nếu có xác nhận, cập nhật trạng thái, nhật ký và giao diện. Nếu mất kết nối, báo lỗi và giữ trạng thái đã xác nhận gần nhất.",
          "chapter": 5,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-41.pdf",
            "page": 2,
            "question": 7,
            "label": "Đề 181 · Nhà thông minh"
          }
        },
        {
          "id": "scan181-written-8",
          "title": "Câu 8",
          "stem": "Bạn sẽ kiểm thử thế nào để biết cảm biến chuyển động bật và tắt đúng những đèn đã chọn? Hãy bao quát các tình huống có thể xảy ra.",
          "answer": "Giả sử cảm biến S được đặt để bật đèn A và tắt đèn B khi có người. Đèn C nằm ngoài quy tắc.\n\n• Ban đầu A tắt, B bật. Khi S báo có người, A phải bật, B phải tắt và C giữ nguyên.\n• Gửi lại cùng tín hiệu khi A đã bật và B đã tắt. Hai đèn phải giữ nguyên trạng thái, tránh trường hợp mỗi lần có tín hiệu lại đảo trạng thái.\n• Thử khi tắt quy tắc, khi chưa gán đèn và khi chỉ gán một đèn. Chỉ đèn thuộc quy tắc đang bật mới được điều khiển.\n• Thử khi không còn người. Kết quả phải theo quy tắc đã thống nhất. Đề chưa quy định đèn tự tắt khi người rời đi.\n• Ngắt kết nối một đèn hoặc cảm biến. Kiểm tra cảnh báo, nhật ký và giao diện để chắc chắn hệ thống không báo thành công khi chưa nhận được xác nhận.\n\nNếu quy tắc có thời gian chờ, thử ngay trước, đúng lúc và ngay sau mốc đó.",
          "chapter": 8,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-41.pdf",
            "page": 2,
            "question": 8,
            "label": "Đề 181 · Nhà thông minh"
          }
        }
      ],
      "source": {
        "path": "Exam-41.pdf",
        "page": 1,
        "label": "Đề 181 · Nhà thông minh"
      },
      "duration": 100,
      "context": "Chủ nhà dùng ứng dụng trên điện thoại để xem trạng thái và điều khiển thiết bị. Ví dụ, họ có thể bật đèn hoặc đặt nhiệt độ máy lạnh ở 25 °C. Các công tắc đèn, máy lạnh và cảm biến chuyển động đều kết nối với bộ điều khiển trung tâm (gateway).\n\nChủ nhà có thể thêm hoặc xóa công tắc và chọn những đèn sẽ bật hoặc tắt khi cảm biến phát hiện có người. Mỗi thiết bị có mã, tên, vị trí, nhà sản xuất và trạng thái bật hoặc tắt. Máy lạnh còn có công suất và nhiệt độ hiện tại. Cảm biến cho biết trong vùng theo dõi có người hay không. Sau này, hệ thống có thể hỗ trợ thêm thiết bị báo khói và điều khiển cửa.\n\nChủ nhà có thể xem thời gian sử dụng thiết bị theo ngày, tuần, tháng, năm hoặc khoảng ngày tự chọn. Mỗi tháng, bộ điều khiển trung tâm tự lập báo cáo và gửi qua email cho chủ nhà."
    },
    {
      "id": "scan182",
      "title": "Đề 182 · Phòng học tự động",
      "path": "Exam-37.pdf",
      "questionIds": [],
      "kind": "written",
      "description": "Thiết kế hệ thống điều khiển phòng học theo lịch và số người có mặt. Dùng gợi ý để kiểm tra cách xử lý các quy tắc chiếu sáng.",
      "written": [
        {
          "id": "scan182-written-1",
          "title": "Câu 1",
          "stem": "Từ mô tả về việc lập và gửi báo cáo sử dụng thiết bị, hãy viết 5 yêu cầu hệ thống có thể kiểm chứng.",
          "answer": "Giả sử trường đo mức sử dụng bằng thời gian thiết bị được bật. Bạn có thể viết 5 yêu cầu sau.\n\n1. Mỗi lần thiết bị bật hoặc tắt, hệ thống phải lưu mã thiết bị, trạng thái và thời điểm thay đổi.\n2. Với từng thiết bị, hệ thống phải tính tổng thời gian bật trong kỳ báo cáo.\n3. Hệ thống phải tổng hợp số liệu theo phòng, dãy phòng, tòa nhà và cơ sở.\n4. Hệ thống phải lập được báo cáo theo tháng, quý và học kỳ, căn cứ vào lịch của trường.\n5. Cuối mỗi tháng, hệ thống phải tự lập báo cáo, gửi cho quản trị viên và ban giám hiệu, đồng thời ghi nhận kết quả gửi.\n\nCần làm rõ cách tính khi thiết bị bật từ tháng trước sang tháng sau. Ví dụ, nếu bật từ 23:50 đến 00:10, có thể tính 10 phút cho mỗi tháng.",
          "chapter": 4,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-37.pdf",
            "page": 2,
            "question": 1,
            "label": "Đề 182 · Phòng học tự động"
          }
        },
        {
          "id": "scan182-written-2",
          "title": "Câu 2",
          "stem": "Vẽ sơ đồ ca sử dụng (use case diagram) cho toàn hệ thống. Mô tả mỗi ca sử dụng trong 1–2 dòng.",
          "answer": "Nhóm các ca sử dụng theo người tham gia để dễ kiểm tra quyền của từng vai trò.\n\n• Sinh viên, khách và giảng viên tra cứu phòng, lịch và đường đi. Chỉ giảng viên được đặt phòng trống để giảng dạy.\n• Phòng Đào tạo nhập và sửa lịch, đồng thời có thể xem nhật ký và camera như quản trị viên.\n• Bảo vệ theo dõi camera, nhận cảnh báo và mở cửa khi cần. Nhân viên vệ sinh mở cửa để dọn phòng. Chỉ đưa thao tác mở cửa vào sơ đồ nếu phần mềm có tham gia xử lý.\n• Dịch vụ AI của ABC cung cấp thông tin về sự hiện diện của người. Hệ thống kết hợp kết quả đó với lịch học để điều khiển thiết bị và phát cảnh báo.\n• Quản trị viên và ban giám hiệu nhận báo cáo sử dụng thiết bị hằng tháng.",
          "chapter": 5,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-37.pdf",
            "page": 2,
            "question": 2,
            "label": "Đề 182 · Phòng học tự động"
          }
        },
        {
          "id": "scan182-written-3",
          "title": "Câu 3",
          "stem": "Liệt kê các thành phần chính trong kiến trúc phần mềm của hệ thống.",
          "answer": "• **Tra cứu và đặt phòng.** Giao diện web, ứng dụng di động, API, bộ xác thực và phân quyền, danh mục phòng, dịch vụ quản lý lịch và đặt phòng.\n• **Điều khiển tự động.** Bộ hẹn giờ, bộ xử lý quy tắc, bộ nhận biết có người trong phòng, bộ kết nối dịch vụ AI và cổng điều khiển thiết bị.\n• **Giám sát.** Bộ theo dõi camera, bộ xử lý cảnh báo và dịch vụ gửi thông báo.\n• **Lưu trữ và báo cáo.** Bộ ghi nhật ký, bộ tổng hợp báo cáo và cơ sở dữ liệu.\n\nĐặt dịch vụ AI của ABC bên ngoài hệ thống. Phần do nhóm thiết kế là bộ gửi dữ liệu cho ABC và nhận kết quả.",
          "chapter": 6,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-37.pdf",
            "page": 2,
            "question": 3,
            "label": "Đề 182 · Phòng học tự động"
          }
        },
        {
          "id": "scan182-written-4",
          "title": "Câu 4",
          "stem": "Dùng các thành phần ở câu 3 để vẽ kiến trúc hệ thống. Chỉ dùng hình hộp và đường nối. Ghi trên mỗi đường nối hai thành phần trao đổi dữ liệu hoặc lệnh gì với nhau.",
          "answer": "1. Giao diện web hoặc điện thoại → API → dịch vụ tra cứu và đặt phòng. Ghi trên đường nối mã phòng, ngày và khung giờ.\n2. Camera và cảm biến → bộ kết nối AI → dịch vụ ABC. Kết quả cho biết khu vực có người hay không.\n3. Bộ xử lý quy tắc nhận lịch học từ bộ hẹn giờ và thông tin có người từ bộ nhận biết. Sau đó, nó gửi lệnh qua cổng điều khiển và nhận xác nhận từ thiết bị.\n4. Khi đã cảnh báo hai lần mà vẫn còn người, dịch vụ thông báo gửi tin cho bảo vệ.\n5. Bộ ghi nhật ký lưu thay đổi trạng thái. Cuối tháng, bộ hẹn giờ yêu cầu tổng hợp số liệu và gửi báo cáo cho hai nhóm người nhận.",
          "chapter": 6,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-37.pdf",
            "page": 2,
            "question": 4,
            "label": "Đề 182 · Phòng học tự động"
          }
        },
        {
          "id": "scan182-written-5",
          "title": "Câu 5",
          "stem": "Khi thiết kế chi tiết, bạn cần những lớp dữ liệu (entity class) nào?",
          "answer": "• **Địa điểm.** Campus (cơ sở) → Building (tòa nhà) → ClassroomBlock (dãy phòng) → Room (phòng). Mỗi cấp có thể chứa nhiều đơn vị cấp dưới. Corridor (hành lang) liên kết với các phòng mà nó phục vụ.\n• **Thiết bị.** Device, Camera và MotionSensor lưu thông tin thiết bị, camera và cảm biến chuyển động.\n• **Lịch và quyền.** LessonSchedule lưu lịch học, Booking lưu lượt đặt phòng, User và Role xác định người dùng và vai trò.\n• **Theo dõi.** OccupancyRecord ghi nhận số người, DeviceUsageRecord lưu thời gian sử dụng, WarningEvent lưu lần cảnh báo, Notification lưu thông báo và Report lưu báo cáo.",
          "chapter": 7,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-37.pdf",
            "page": 2,
            "question": 5,
            "label": "Đề 182 · Phòng học tự động"
          }
        },
        {
          "id": "scan182-written-6",
          "title": "Câu 6",
          "stem": "Vẽ sơ đồ lớp từ các lớp dữ liệu ở câu 5. Bổ sung các lớp xử lý nghiệp vụ và giao diện khi cần. Ghi rõ kiểu dữ liệu của thuộc tính và tham số, cũng như phạm vi truy cập (visibility) của thuộc tính và phương thức.",
          "answer": "Ví dụ, Room có −id: String và −capacity: int. Booking có −start: DateTime, −end: DateTime và −status: BookingStatus. Một phòng có thể có nhiều lượt đặt. Mỗi lượt đặt gắn với một phòng cụ thể.\n\n**Đặt phòng.** BookingController nhận yêu cầu qua +book(userId: String, roomId: String, start: DateTime, end: DateTime): BookingResult.\n\n**Điều khiển phòng.** RoomController dùng ScheduleService để kiểm tra tiết kế tiếp qua +hasNextLesson(roomId: String, at: DateTime): boolean. OccupancyService cung cấp số người từ OccupancyRecord gồm −count: int và −at: DateTime. DeviceGateway gửi lệnh tới Device và nhận trạng thái mới.\n\nKhi vẽ, dùng dấu − cho thuộc tính riêng tư, dấu + cho phương thức công khai và ghi số lượng đối tượng ở mỗi đầu liên kết.",
          "chapter": 7,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-37.pdf",
            "page": 2,
            "question": 6,
            "label": "Đề 182 · Phòng học tự động"
          }
        },
        {
          "id": "scan182-written-7",
          "title": "Câu 7",
          "stem": "Chọn một chức năng khác đăng nhập và đăng xuất. Dùng các lớp ở câu 6 để mô tả chi tiết chức năng đó bằng một trong ba sơ đồ UML — tuần tự, hoạt động hoặc trạng thái.",
          "answer": "Chẳng hạn, vẽ sơ đồ hoạt động khi một tiết học kết thúc.\n\n1. RoomController hỏi ScheduleService xem có tiết kế tiếp hay không. Nếu có, giữ phòng sẵn sàng cho tiết sau.\n2. Nếu không có tiết kế tiếp, kiểm tra số người qua OccupancyService. Khi phòng trống, gọi DeviceGateway để tắt thiết bị, đóng và khóa cửa.\n3. Nếu vẫn còn người sau 15 phút, phát cảnh báo qua loa rồi kiểm tra lại. Khi phòng đã trống, quay về bước tắt thiết bị và khóa cửa.\n4. Nếu đã cảnh báo hai lần mà vẫn còn người, gửi thông báo cho bảo vệ trực ban.\n\nNếu cảm biến hoặc AI gặp lỗi, một phương án là hoãn khóa cửa và báo bảo vệ kiểm tra. Ghi rõ đây là giả định của bạn.",
          "chapter": 5,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-37.pdf",
            "page": 3,
            "question": 7,
            "label": "Đề 182 · Phòng học tự động"
          }
        },
        {
          "id": "scan182-written-8",
          "title": "Câu 8",
          "stem": "Thiết kế các ca kiểm thử cho việc bật và tắt đèn ở một hành lang. Hãy xét cả thời gian, người qua lại và lịch học của dãy phòng.",
          "answer": "Lập bảng quyết định với ba câu hỏi có hoặc không. Có đang trong khoảng 18:00–05:00 không? Hành lang có người không? Trong dãy có lớp đang học không? Ba điều kiện cho 8 tổ hợp.\n\nĐề chưa nói rõ quy tắc nào được ưu tiên khi hành lang vắng nhưng vẫn có lớp. Ví dụ, bạn có thể giả sử khung giờ là điều kiện bắt buộc và trong khung giờ đó, chỉ cần có người hoặc có lớp đang học là đèn sáng.\n\n• Ngoài khung giờ, đèn tắt trong cả 4 tổ hợp.\n• Trong khung giờ, đèn bật ở 3 tổ hợp có người hoặc có lớp. Khi hành lang vắng và không còn lớp, đèn tắt.\n\nThử thêm lúc 17:59, 18:00, 04:59, 05:00 và đúng lúc tiết học kết thúc. Ghi lại trạng thái đèn và nhật ký dự kiến cho từng ca. Khi đổi giả định về thứ tự ưu tiên, hãy cập nhật lại kết quả mong đợi.",
          "chapter": 8,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-37.pdf",
            "page": 3,
            "question": 8,
            "label": "Đề 182 · Phòng học tự động"
          }
        }
      ],
      "source": {
        "path": "Exam-37.pdf",
        "page": 1,
        "label": "Đề 182 · Phòng học tự động"
      },
      "duration": 100,
      "context": "Năm 2019, Đại học Bách Khoa triển khai hệ thống quản lý phòng học tự động. Phòng Đào tạo nhập và cập nhật thời khóa biểu. Sinh viên, giảng viên và khách có thể tra cứu phòng, lịch học, bản đồ và đường đi trên web hoặc điện thoại. Giảng viên còn có thể đặt phòng trống để dạy học.\n\n**Trong phòng học**\nTrước giờ học 15 phút, hệ thống mở cửa, bật đèn và quạt. Khi hết tiết, nếu phòng đã trống và không có tiết kế tiếp, hệ thống tắt đèn, quạt và máy chiếu rồi đóng và khóa cửa. Nếu sau 15 phút vẫn còn người, loa phát cảnh báo. Nếu đã cảnh báo hai lần mà vẫn còn người, hệ thống gửi thông báo đẩy cho bảo vệ trực ban.\n\nCamera và cảm biến theo dõi trong phòng, ngoài phòng và hành lang. Dịch vụ AI của công ty ABC xử lý hình ảnh và dữ liệu cảm biến để nhận biết có người hay không. Bảo vệ có thể xem camera, dùng thẻ từ và chìa khóa cơ để mở cửa, bật đèn. Nhân viên vệ sinh có thể mở cửa để dọn phòng.\n\n**Ngoài hành lang**\nĐèn chỉ bật trong khoảng từ 18:00 đến 05:00 hôm sau và tắt khi không có người. Nếu trong dãy có phòng đang học, đèn hành lang tương ứng phải sáng đến hết tiết.\n\n**Giám sát và báo cáo**\nQuản trị viên và Phòng Đào tạo có thể xem nhật ký và camera. Hệ thống tự tổng hợp mức sử dụng thiết bị theo phòng, dãy phòng, tòa nhà và cơ sở. Báo cáo có thể tính theo tháng, quý hoặc học kỳ. Cuối mỗi tháng, hệ thống gửi báo cáo cho quản trị viên và ban giám hiệu."
    },
    {
      "id": "scan192",
      "title": "Đề 192 · Chấm bài tập tự động",
      "path": "Exam-42.png",
      "questionIds": [],
      "kind": "written",
      "description": "Phân tích quy trình nộp, chạy thử và chấm bài. Một số chú thích nhỏ trong ảnh đề khó đọc nên phần này được diễn giải lại để tự luyện.",
      "written": [
        {
          "id": "scan192-written-1",
          "title": "Câu 1",
          "stem": "Nêu 3 mục tiêu (goal) của hệ thống. Với mỗi mục tiêu, hãy viết một yêu cầu phi chức năng tương ứng mà bạn có thể kiểm tra được.",
          "answer": "Mục tiêu cho biết người dùng muốn đạt điều gì. Yêu cầu phi chức năng cho biết cần đo hoặc kiểm tra thế nào để biết mục tiêu đó đã đạt. Ví dụ dưới đây dùng các ngưỡng giả định.\n\n1. **Nhận phản hồi sớm.** Khi 100 bài hợp lệ được nộp cùng lúc, ít nhất 95 bài nhận kết quả trong vòng 60 giây.\n2. **Dùng được trên nhiều thiết bị.** Trên mỗi tổ hợp trình duyệt và kích thước màn hình mà trường cam kết hỗ trợ, giảng viên phải tạo được bài tập và sinh viên phải nộp được bài.\n3. **Bảo vệ bài nộp.** Hệ thống chạy mỗi bài trong một môi trường riêng, giới hạn thời gian, CPU và bộ nhớ. Kiểm tra rằng chương trình của một sinh viên không đọc được tệp của sinh viên khác.",
          "chapter": 4,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-42.png",
            "page": 1,
            "question": 1,
            "label": "Đề 192 · Chấm bài tập tự động"
          }
        },
        {
          "id": "scan192-written-2",
          "title": "Câu 2",
          "stem": "Vẽ sơ đồ ca sử dụng (use case diagram) cho toàn hệ thống. Mô tả mỗi ca sử dụng trong 1–2 dòng.",
          "answer": "• **Giảng viên** xem lớp, tạo bài tập, đặt hạn nộp và cấu hình chấm. Người được phân công xem kết quả và xử lý phiếu khiếu nại.\n• **Sinh viên** xem lớp và hạn nộp, nộp bài, xem kết quả, tạo và theo dõi phiếu khiếu nại.\n• **CAS** xác thực tài khoản trường. **VeriPlag** nhận mã nguồn và trả về các nhóm bài cần kiểm tra thêm. **Dịch vụ email** chuyển kết quả đến sinh viên.\n\nNếu nhóm tự xây phần biên dịch và chạy thử, đặt chức năng này trong hệ thống. Nếu thuê dịch vụ bên ngoài, vẽ dịch vụ đó như một tác nhân hỗ trợ.",
          "chapter": 5,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-42.png",
            "page": 1,
            "question": 2,
            "label": "Đề 192 · Chấm bài tập tự động"
          }
        },
        {
          "id": "scan192-written-3",
          "title": "Câu 3",
          "stem": "Liệt kê các thành phần chính trong kiến trúc phần mềm của hệ thống.",
          "answer": "• Giao diện web, API và bộ kết nối CAS tiếp nhận yêu cầu và xác thực người dùng.\n• Các thành phần quản lý lớp, bài tập và lịch nộp cho biết sinh viên cần làm gì và hạn nộp là khi nào.\n• Bộ nhận bài lưu mã nguồn và đưa yêu cầu chấm vào hàng đợi. Bộ chấm lấy bài ra, biên dịch và chạy từng ca kiểm thử trong môi trường cách ly.\n• Bộ lưu kết quả, cơ sở dữ liệu, bộ kết nối VeriPlag, dịch vụ email và bộ xử lý khiếu nại hỗ trợ các bước sau khi nộp bài.",
          "chapter": 6,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-42.png",
            "page": 1,
            "question": 3,
            "label": "Đề 192 · Chấm bài tập tự động"
          }
        },
        {
          "id": "scan192-written-4",
          "title": "Câu 4",
          "stem": "Dùng các thành phần ở câu 3 để vẽ kiến trúc hệ thống. Chỉ dùng hình hộp và đường nối. Ghi trên mỗi đường nối hai thành phần trao đổi dữ liệu hoặc lệnh gì với nhau.",
          "answer": "• Trình duyệt → API → bộ kết nối CAS để xác thực. Sau đó, API chuyển yêu cầu xem lớp và bài tập đến các thành phần tương ứng.\n• Bộ nhận bài → kho tệp để lưu mã nguồn. Bộ nhận bài → hàng đợi để gửi mã bài cần chấm.\n• Bộ chấm lấy mã nguồn, cấu hình và ca kiểm thử, sau đó gửi kết quả từng ca cho bộ lưu kết quả.\n• Bộ kết nối VeriPlag gửi mã nguồn và nhận danh sách các nhóm bài cần kiểm tra.\n• Bộ lưu kết quả cập nhật cơ sở dữ liệu để sinh viên xem trên web và chuyển thông báo cho dịch vụ email.\n• Khi có khiếu nại, bộ xử lý nhận nội dung và tệp đính kèm rồi chuyển phiếu đến người phụ trách.",
          "chapter": 6,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-42.png",
            "page": 1,
            "question": 4,
            "label": "Đề 192 · Chấm bài tập tự động"
          }
        },
        {
          "id": "scan192-written-5",
          "title": "Câu 5",
          "stem": "Khi thiết kế chi tiết, bạn cần những lớp dữ liệu (entity class) nào?",
          "answer": "**Người dùng và lớp học.** User, Student, Lecturer, Semester, Course, ClassSection, Enrollment và TeachingAssignment. Tách môn học (Course) khỏi lớp mở trong một học kỳ (ClassSection) để biết giảng viên dạy lớp nào.\n\n**Bài tập và kết quả.** Assignment, SubmissionConfiguration, Submission, TestCase, TestResult, Grade và PlagiarismResult. Mỗi lần nộp thuộc về một sinh viên và một bài tập. Mỗi TestResult gắn một lần nộp với một ca kiểm thử cụ thể.\n\n**Khiếu nại.** Ticket liên kết bài nộp, người gửi, người xử lý và các tệp đính kèm (Attachment).",
          "chapter": 7,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-42.png",
            "page": 1,
            "question": 5,
            "label": "Đề 192 · Chấm bài tập tự động"
          }
        },
        {
          "id": "scan192-written-6",
          "title": "Câu 6",
          "stem": "Vẽ sơ đồ lớp từ các lớp dữ liệu ở câu 5. Bổ sung các lớp xử lý nghiệp vụ và giao diện khi cần. Ghi rõ kiểu dữ liệu của thuộc tính và tham số, cũng như phạm vi truy cập (visibility) của thuộc tính và phương thức.",
          "answer": "Ở nhánh nộp bài, ClassSection có −id: String và −active: boolean. Mỗi lớp có thể có nhiều Assignment với −deadline: DateTime. Mỗi Submission có −id: String, −submittedAt: DateTime và −status: SubmissionStatus. Một lần nộp có thể có nhiều TestResult, mỗi kết quả có −verdict: Verdict và −runtimeMs: int.\n\nGiao diện SubmissionView gọi SubmissionController qua +submit(studentId: String, assignmentId: String, file: File): Submission. GradingService chấm bài qua +evaluate(submissionId: String): EvaluationResult.\n\nỞ nhánh tìm kiếm, SearchController có +findActiveCourses(lecturerId: String, keyword: String): List<Course>. Khi truy vấn, CourseRepository phải lọc theo giảng viên, học kỳ, từ khóa và trạng thái lớp.",
          "chapter": 7,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-42.png",
            "page": 1,
            "question": 6,
            "label": "Đề 192 · Chấm bài tập tự động"
          }
        },
        {
          "id": "scan192-written-7",
          "title": "Câu 7",
          "stem": "Chọn một chức năng khác đăng nhập và đăng xuất. Dùng các lớp ở câu 6 để mô tả chi tiết chức năng đó bằng một trong ba sơ đồ UML — tuần tự, hoạt động hoặc trạng thái.",
          "answer": "Ví dụ, mô tả quá trình nộp và chấm một bài bằng sơ đồ tuần tự.\n\n1. Sinh viên chọn tệp trên SubmissionView. Giao diện gọi SubmissionController.submit().\n2. Bộ điều khiển kiểm tra quyền nộp, hạn nộp, loại và kích thước tệp. Nếu hợp lệ, lưu lần nộp và đưa bài vào hàng đợi.\n3. Bộ chấm gọi GradingService.evaluate(). Dùng **alt** để tách trường hợp biên dịch lỗi và biên dịch thành công. Khi thành công, dùng **loop** để chạy từng ca kiểm thử và ghi kết quả cùng thời gian chạy.\n4. Hệ thống lưu kết quả, cập nhật trạng thái và gửi email. Thể hiện cả bước gửi mã nguồn sang VeriPlag và nhận kết quả kiểm tra sao chép.\n\nNếu bài chạy quá thời gian, xử lý theo giới hạn đã cấu hình cho bài tập.",
          "chapter": 5,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-42.png",
            "page": 1,
            "question": 7,
            "label": "Đề 192 · Chấm bài tập tự động"
          }
        },
        {
          "id": "scan192-written-8",
          "title": "Câu 8",
          "stem": "Thiết kế các ca kiểm thử cho chức năng tìm môn học đang hoạt động của một giảng viên.",
          "answer": "Giả sử giảng viên A đang dạy môn “Lập trình 1”, từng dạy “Lập trình 2” ở học kỳ trước và có một lớp “Lập trình 3” chưa kích hoạt. Giảng viên B đang dạy “Lập trình 4”. Đăng nhập bằng tài khoản A.\n\n• Tìm “Lập trình 1”. Kết quả phải có môn này.\n• Nếu hệ thống cho phép khớp một phần, tìm “Lập trình”. Kết quả chỉ có “Lập trình 1”. Ba môn còn lại lần lượt sai học kỳ, chưa kích hoạt và thuộc giảng viên khác.\n• Tìm tên không tồn tại. Hệ thống phải báo không có kết quả.\n• Chuyển lớp của A sang trạng thái ngừng hoạt động rồi tìm lại. Môn đó phải biến mất nếu A không còn lớp nào khác đang dạy cho môn này.\n\nThử thêm từ khóa rỗng, khoảng trắng, chữ hoa, chữ có dấu, kết quả nhiều trang và lỗi kết nối. Ghi trước kết quả mong đợi theo quy tắc tìm kiếm đã thống nhất.",
          "chapter": 8,
          "answerOrigin": "inferred",
          "source": {
            "path": "Exam-42.png",
            "page": 1,
            "question": 8,
            "label": "Đề 192 · Chấm bài tập tự động"
          }
        }
      ],
      "source": {
        "path": "Exam-42.png",
        "page": 1,
        "label": "Đề 192 · Chấm bài tập tự động"
      },
      "duration": 100,
      "context": "Khoa Máy tính của Đại học Bách Khoa cần một hệ thống hỗ trợ giảng dạy và tự động chấm bài tập lớn. Giảng viên và sinh viên đăng nhập bằng tài khoản trường qua dịch vụ xác thực tập trung (CAS). Trang chính hiển thị các lớp đang hoạt động trong học kỳ hiện tại. Lớp của học kỳ trước và học kỳ sau nằm trong nhóm chưa kích hoạt.\n\n**Giao và nộp bài**\nGiảng viên tạo bài tập cho từng lớp, nêu yêu cầu, hạn nộp và quy định nộp bài. Sinh viên xem các mốc thời gian trên biểu đồ và chọn liên kết để nộp bài. Hệ thống hiển thị ngôn ngữ lập trình, thời gian thực hiện và một trong các trạng thái gồm chưa xem, biên dịch thất bại, chạy thử thất bại hoặc vượt qua các ca kiểm thử mẫu.\n\n**Chấm và phản hồi**\nMỗi ca kiểm thử có một kết quả gồm lỗi biên dịch (compile error), lỗi khi chạy (runtime error), sai kết quả (wrong answer), đạt (accepted) hoặc lỗi chưa xác định (unknown error). Hệ thống gửi mã nguồn tới dịch vụ VeriPlag để nhận danh sách những nhóm bài có dấu hiệu sao chép.\n\nSinh viên theo dõi tiến độ chấm trên hệ thống và nhận email khi có kết quả. Nếu muốn khiếu nại, sinh viên tạo một phiếu yêu cầu (ticket), mô tả vấn đề và đính kèm tệp liên quan. Hệ thống tìm người phụ trách để xử lý phiếu."
    },
    {
      "id": "exam211",
      "title": "Cuối kỳ 211 · Quản lý phòng thực hành",
      "path": "Exam-39.pdf",
      "duration": 100,
      "questionIds": [],
      "context": "Trong bối cảnh mở cửa trường sau giãn cách, Khoa Khoa học và Kỹ thuật Máy tính cần quản lý các phòng thực hành (lab). Các quy định dưới đây là dữ kiện của đề thi học kỳ 211.\n\n**Đặt lịch**\nSinh viên đăng nhập qua hệ thống đăng nhập một lần (SSO) của trường để xem, đặt hoặc hủy lịch trên web. Sinh viên phải đặt lịch trước khi vào phòng. Lịch có thể được duyệt tự động hoặc do người quản lý duyệt. SSO chịu trách nhiệm tạo tài khoản và quản lý thông tin cá nhân.\n\n**Kiểm soát ra vào**\nTại cửa, sinh viên quét thẻ RFID và đưa mã QR trên ứng dụng PC-Covid cho camera đọc. Hệ thống tra cứu số mũi vắc xin từ máy chủ tương ứng. Cửa chỉ mở nếu sinh viên đã tiêm ít nhất 2 mũi và việc cho vào không làm số sinh viên trong phòng vượt quá 5 người.\n\nDịch vụ AI phân tích hình ảnh camera để đếm người. Nếu có người vào mà không quét mã, chẳng hạn hai người cùng vào sau một lần quét, hệ thống phát cảnh báo qua loa và gửi email cho người quản lý. Người quản lý có thể mở cửa từ xa trong trường hợp khẩn cấp.\n\n**Báo cáo**\nCuối mỗi tuần, người quản lý phòng và thư ký khoa nhận danh sách sinh viên ra vào. Cuối mỗi tháng, người quản lý phòng và trưởng khoa nhận báo cáo về tần suất sử dụng phòng.",
      "written": [
        {
          "id": "exam211-written-1",
          "stem": "Viết kịch bản ca sử dụng cho tính năng xem và đặt lịch phòng thực hành.",
          "answer": "**Tác nhân và mục tiêu.** Sinh viên muốn tìm một ca trống và đăng ký sử dụng phòng. Trước khi bắt đầu, sinh viên đã đăng nhập qua SSO.\n\n**Luồng chính**\n1. Sinh viên chọn phòng và ngày. Hệ thống hiển thị các ca có thể đặt.\n2. Sinh viên chọn ca và xác nhận đăng ký.\n3. Hệ thống kiểm tra điều kiện đặt, lưu đăng ký và thông báo trạng thái chờ duyệt hoặc đã duyệt.\n\n**Ngoại lệ.** Nếu ca vừa hết chỗ hoặc trùng lịch, hệ thống đề nghị chọn ca khác. Nếu lưu thất bại, hệ thống báo lỗi và không để lại đăng ký dở dang.\n\n**Sau khi thành công**, sinh viên có thể xem mã đăng ký, phòng, ca và trạng thái. Quy tắc xử lý trùng lịch là giả định cần xác nhận.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-39.pdf",
            "page": 2,
            "label": "Cuối kỳ 211 · Quản lý phòng thực hành",
            "question": 1
          }
        },
        {
          "id": "exam211-written-2",
          "stem": "Vẽ sơ đồ ca sử dụng (use case diagram) cho toàn hệ thống. Mô tả mỗi ca sử dụng trong 1–2 dòng.",
          "answer": "• Sinh viên xem, đặt hoặc hủy lịch và quét thẻ cùng mã QR để vào phòng.\n• Người quản lý duyệt lịch, mở cửa khẩn cấp, nhận cảnh báo và cả hai loại báo cáo.\n• Trưởng khoa nhận báo cáo sử dụng phòng theo tháng. Thư ký khoa nhận danh sách ra vào theo tuần.\n• SSO xác thực người dùng. Dịch vụ tra cứu tiêm chủng trả số mũi đã tiêm. AI đếm người và hỗ trợ phát hiện lượt vào bất thường.\n\nVẽ giao diện web bên trong phạm vi phần mềm. Đặt thiết bị đọc thẻ, camera và bộ điều khiển cửa bên ngoài nếu bạn chỉ thiết kế phần mềm quản lý phòng. Việc tạo tài khoản thuộc SSO.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-39.pdf",
            "page": 2,
            "label": "Cuối kỳ 211 · Quản lý phòng thực hành",
            "question": 2
          }
        },
        {
          "id": "exam211-written-3",
          "stem": "Liệt kê các thành phần chính trong kiến trúc phần mềm của hệ thống.",
          "answer": "• Giao diện web và API phục vụ người dùng. Bộ kết nối SSO xác thực tài khoản.\n• Dịch vụ đặt phòng quản lý lịch và xét duyệt đăng ký.\n• Bộ kiểm soát cửa nhận dữ liệu từ đầu đọc RFID, đầu đọc QR và camera. Nó dùng hai bộ kết nối để tra số mũi đã tiêm và nhận số người từ AI.\n• Bộ cảnh báo điều khiển loa và gửi email. Bộ hẹn giờ tạo báo cáo tuần và tháng từ kho dữ liệu lịch đặt và nhật ký ra vào.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-39.pdf",
            "page": 2,
            "label": "Cuối kỳ 211 · Quản lý phòng thực hành",
            "question": 3
          }
        },
        {
          "id": "exam211-written-4",
          "stem": "Dùng các thành phần ở câu 3 để vẽ kiến trúc hệ thống. Chỉ dùng hình hộp và đường nối. Ghi trên mỗi đường nối hai thành phần trao đổi dữ liệu hoặc lệnh gì với nhau.",
          "answer": "**Đặt lịch.** Giao diện web → API → dịch vụ đặt phòng → cơ sở dữ liệu. API gửi yêu cầu xác thực đến SSO.\n\n**Mở cửa.** Đầu đọc và camera → bộ kiểm soát cửa. Bộ này hỏi dịch vụ đặt phòng về lịch, dịch vụ tiêm chủng về số mũi và AI về số người. Khi đủ điều kiện, nó gửi lệnh mở cửa và ghi nhật ký.\n\n**Cảnh báo và báo cáo.** Khi phát hiện lượt vào bất thường, bộ kiểm soát cửa gửi sự kiện cho bộ cảnh báo để phát loa và gửi email. Theo lịch tuần hoặc tháng, bộ lập báo cáo đọc nhật ký và gửi báo cáo cho đúng người nhận.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-39.pdf",
            "page": 2,
            "label": "Cuối kỳ 211 · Quản lý phòng thực hành",
            "question": 4
          }
        },
        {
          "id": "exam211-written-5",
          "stem": "Khi thiết kế chi tiết, bạn cần những lớp dữ liệu (entity class) nào?",
          "answer": "• **Đặt phòng.** Lab (phòng), UserReference (mã tham chiếu người dùng), TimeSlot (ca), Booking (đăng ký) và Approval (kết quả xét duyệt).\n• **Ra vào.** AccessEvent ghi nhận từng lượt. OccupancyObservation lưu số người tại một thời điểm. Có thể dùng VaccineStatusReference để tham chiếu kết quả kiểm tra tiêm chủng và AccessDecision để lưu quyết định mở cửa.\n• **Theo dõi.** Alert lưu cảnh báo, UsageReport lưu báo cáo và Device lưu cấu hình thiết bị nếu cần.\n\nTài khoản do SSO quản lý, vì vậy phần mềm đặt phòng chỉ cần mã tham chiếu người dùng.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-39.pdf",
            "page": 2,
            "label": "Cuối kỳ 211 · Quản lý phòng thực hành",
            "question": 5
          }
        },
        {
          "id": "exam211-written-6",
          "stem": "Vẽ sơ đồ lớp từ các lớp dữ liệu ở câu 5. Bổ sung các lớp xử lý nghiệp vụ và giao diện khi cần. Ghi rõ kiểu dữ liệu của thuộc tính và tham số, cũng như phạm vi truy cập (visibility) của thuộc tính và phương thức.",
          "answer": "Một Lab có thể có nhiều TimeSlot. Một TimeSlot có thể có nhiều Booking. Mỗi Booking thuộc về một UserReference và có −id: UUID, −status: BookingStatus, −slot: TimeSlot.\n\nGiao diện BookingView gửi yêu cầu đến BookingController. Bộ điều khiển gọi BookingService qua +requestBooking(studentId: String, labId: UUID, slotId: UUID): BookingResult.\n\nỞ cửa, AccessControlService kiểm tra đăng ký rồi gọi hai giao diện VaccineGateway và AiOccupancyGateway để lấy thông tin cần thiết. Dùng mũi tên phụ thuộc từ lớp gọi đến giao diện mà nó sử dụng.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-39.pdf",
            "page": 2,
            "label": "Cuối kỳ 211 · Quản lý phòng thực hành",
            "question": 6
          }
        },
        {
          "id": "exam211-written-7",
          "stem": "Chọn một chức năng khác đăng nhập và đăng xuất. Dùng các lớp ở câu 6 để mô tả chi tiết chức năng đó bằng một trong ba sơ đồ UML — tuần tự, hoạt động hoặc trạng thái.",
          "answer": "Chọn sơ đồ hoạt động cho một lượt vào phòng.\n\n1. Nhận mã thẻ RFID và mã QR. AccessControlService kiểm tra lịch và tra số mũi đã tiêm qua VaccineGateway.\n2. Nếu không có lịch hợp lệ hoặc chưa đủ 2 mũi, giữ cửa đóng và ghi lý do.\n3. Hỏi AiOccupancyGateway số người hiện tại. Nếu đã có 5 người, từ chối lượt vào. Nếu có 4 người và các điều kiện khác đều đạt, cho phép thêm một người.\n4. Lưu AccessEvent. Nếu phát hiện hai người đi vào sau một lượt quét, phát loa và gửi email cho người quản lý.\n\nNếu dịch vụ ngoài không phản hồi, có thể đề xuất chờ quản lý xác minh trước khi mở. Ghi rõ đây là giả định xử lý lỗi.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-39.pdf",
            "page": 2,
            "label": "Cuối kỳ 211 · Quản lý phòng thực hành",
            "question": 7
          }
        }
      ],
      "description": "Viết kịch bản đặt lịch, thiết kế hệ thống kiểm soát cửa và xử lý các trường hợp ngoại lệ. Lời giải là gợi ý tham khảo."
    },
    {
      "id": "exam212",
      "title": "Đề tham khảo 212 · Kiểm soát ra vào bằng IoT",
      "path": "Exam-43.pdf",
      "duration": null,
      "questionIds": [],
      "context": "Tháng 4/2022, Đại học B dự kiến đón sinh viên trở lại trường. Theo tình huống trong đề, trường đặt máy IoT ở cổng để ghi nhận lượt vào (check-in) của cán bộ, giảng viên, sinh viên và khách. Mỗi máy có thiết bị rửa tay tự động.\n\n**Quy trình tại cổng**\n1. Camera đọc mã vạch trên thẻ cán bộ hoặc sinh viên, hoặc mã QR từ PC-Covid, để nhận dạng và kiểm tra thông tin tiêm chủng. Đề quy ước thẻ xanh là đã tiêm đủ 2 mũi, thẻ vàng là đã tiêm 0–1 mũi và thẻ đỏ là trường hợp F0.\n2. Cảm biến đo thân nhiệt.\n3. Dịch vụ AI kiểm tra việc đeo khẩu trang.\n\nMáy hiển thị đèn vàng khi người vào có thẻ vàng hoặc không đeo khẩu trang, đèn đỏ khi thân nhiệt cao hoặc thuộc diện F0, đèn cam cho khách và đèn xanh khi bình thường.\n\n**Dữ liệu và ứng dụng web**\nMáy đồng bộ thông tin tiêm chủng và từng lượt vào với cơ sở dữ liệu tập trung của trường. Mỗi lượt có danh tính, thời gian, địa điểm, thân nhiệt và tình trạng đeo khẩu trang.\n\nCán bộ, giảng viên và sinh viên có thể phản hồi trên web nếu thông tin tiêm chủng chưa đúng. Cán bộ quản lý duyệt phản hồi để lưu vào cơ sở dữ liệu, tra cứu lượt vào và xem thống kê theo máy và khoảng thời gian. Hệ thống SSO của trường phụ trách đăng nhập, tạo tài khoản và quản lý thông tin cá nhân.",
      "written": [
        {
          "id": "exam212-written-1",
          "stem": "Vẽ sơ đồ ca sử dụng (use case diagram) cho toàn hệ thống. Mô tả mỗi ca sử dụng trong 1–2 dòng.",
          "answer": "Giả sử phạm vi dự án gồm phần mềm trên máy IoT và ứng dụng web.\n\n• Người vào trường thực hiện check-in và sử dụng máy rửa tay. Trong lúc check-in, máy nhận dạng, đo thân nhiệt, kiểm tra khẩu trang và hiển thị màu đèn.\n• Cán bộ, giảng viên và sinh viên gửi phản hồi về thông tin tiêm chủng.\n• Cán bộ quản lý duyệt phản hồi, tra cứu lượt vào và xem thống kê theo máy trong khoảng thời gian đã chọn.\n• SSO xác thực tài khoản. Dịch vụ AI trả kết quả kiểm tra khẩu trang. Nếu cơ sở dữ liệu của trường nằm ngoài phạm vi dự án, thể hiện việc đồng bộ với hệ thống này.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-43.pdf",
            "page": 2,
            "label": "Đề tham khảo 212 · Kiểm soát ra vào bằng IoT",
            "question": 1
          }
        },
        {
          "id": "exam212-written-2",
          "stem": "Chọn tính năng bạn cho là quan trọng nhất của máy IoT và viết kịch bản ca sử dụng cho tính năng đó.",
          "answer": "**Ví dụ về check-in.** Người vào trường muốn ghi nhận lượt vào. Máy đã sẵn sàng và có thể đọc thẻ hoặc mã QR.\n\n**Luồng chính.** Máy nhận dạng và tra thông tin tiêm chủng, đo thân nhiệt, rồi gọi AI kiểm tra khẩu trang. Sau đó máy chọn màu đèn, hiển thị kết quả, lưu lượt vào và đồng bộ về trường.\n\n**Nhánh khác.** Xét riêng trường hợp khách, mã không đọc được, mất kết nối và từng loại cảnh báo. Ví dụ, người có thẻ vàng lại sốt cao thỏa cả điều kiện đèn vàng và đèn đỏ. Có thể đề xuất ưu tiên đèn đỏ, nhưng cần ghi rõ đề chưa quy định điều này.\n\n**Kết quả thành công.** Lượt vào đã được ghi nhận với đủ thông tin và người dùng thấy màu đèn tương ứng.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-43.pdf",
            "page": 2,
            "label": "Đề tham khảo 212 · Kiểm soát ra vào bằng IoT",
            "question": 2
          }
        },
        {
          "id": "exam212-written-3",
          "stem": "Liệt kê các thành phần chính trong kiến trúc phần mềm của hệ thống.",
          "answer": "**Tại máy IoT** có bộ đọc mã, bộ đo nhiệt, bộ kết nối AI, bộ điều phối check-in, bộ tra cứu thông tin tiêm chủng, bộ điều khiển đèn và máy rửa tay. Bộ đồng bộ chuyển dữ liệu về trường.\n\n**Tại hệ thống trung tâm** có API, cơ sở dữ liệu, ứng dụng web, bộ kết nối SSO và các dịch vụ duyệt phản hồi, tra cứu, thống kê. Nếu muốn hỗ trợ mất mạng tạm thời, có thể bổ sung hàng đợi trên máy để lưu các lượt chưa đồng bộ.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-43.pdf",
            "page": 2,
            "label": "Đề tham khảo 212 · Kiểm soát ra vào bằng IoT",
            "question": 3
          }
        },
        {
          "id": "exam212-written-4",
          "stem": "Dùng các thành phần ở câu 3 để vẽ kiến trúc hệ thống. Chỉ dùng hình hộp và đường nối. Ghi trên mỗi đường nối hai thành phần trao đổi dữ liệu hoặc lệnh gì với nhau.",
          "answer": "Vẽ một nhóm hộp cho máy IoT và một nhóm cho hệ thống trung tâm.\n\n• Đầu đọc mã và cảm biến → bộ điều phối. Bộ điều phối nhận thông tin tiêm chủng và kết quả AI, sau đó gửi lệnh chọn màu cho đèn.\n• Bộ đồng bộ → API trung tâm → cơ sở dữ liệu. Ghi rõ dữ liệu lượt vào đi từ máy về trường và thông tin tiêm chủng được cập nhật cho máy.\n• Ứng dụng web → API → dịch vụ phản hồi, tra cứu hoặc thống kê. API kết nối với SSO để xác thực.\n\nNếu lưu tạm lúc mất mạng, hãy chỉ ra nơi lưu và cách tránh tạo hai bản ghi khi gửi lại.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-43.pdf",
            "page": 2,
            "label": "Đề tham khảo 212 · Kiểm soát ra vào bằng IoT",
            "question": 4
          }
        },
        {
          "id": "exam212-written-5",
          "stem": "Chọn một thành phần hoặc một nhánh chức năng. Liệt kê các lớp dữ liệu cần dùng khi thiết kế chi tiết phần đó.",
          "answer": "Nếu chọn check-in, bắt đầu với **CheckInEvent**. Mỗi lượt gắn với một máy (IoTStation), thời điểm, địa điểm, thông tin nhận dạng (PersonReference), lần đo nhiệt (TemperatureReading), kết quả khẩu trang (MaskCheckResult) và quyết định cảnh báo (AlertDecision). Dùng VaccinationRecord để thể hiện thông tin tiêm chủng.\n\nNếu chọn nhánh phản hồi, có thể dùng VaccinationFeedback cho yêu cầu điều chỉnh và ReviewDecision cho kết quả duyệt. Liên kết hai lớp này với người gửi và người duyệt tương ứng.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-43.pdf",
            "page": 2,
            "label": "Đề tham khảo 212 · Kiểm soát ra vào bằng IoT",
            "question": 5
          }
        },
        {
          "id": "exam212-written-6",
          "stem": "Vẽ sơ đồ lớp từ các lớp dữ liệu ở câu 5. Bổ sung các lớp xử lý nghiệp vụ và giao diện khi cần. Ghi rõ kiểu dữ liệu của thuộc tính và tham số, cũng như phạm vi truy cập (visibility) của thuộc tính và phương thức.",
          "answer": "Ví dụ, một IoTStation ghi nhận nhiều CheckInEvent. Mỗi sự kiện có −time: DateTime, −temperature: Decimal và −color: AlertColor. Kiểu AlertColor gồm xanh, vàng, đỏ và cam.\n\nCheckInController gọi CheckInService qua +checkIn(identityToken: String, stationId: UUID): CheckInResult. Dịch vụ này lấy danh tính qua IdentityGateway, đo nhiệt qua TemperatureSensor và gọi MaskAiGateway để kiểm tra khẩu trang. Sau đó, LedController hiển thị màu và EventRepository lưu sự kiện.\n\nKhi vẽ liên kết với PersonReference, hãy nêu cách xử lý khách vãng lai nếu họ chưa có hồ sơ trong trường.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-43.pdf",
            "page": 2,
            "label": "Đề tham khảo 212 · Kiểm soát ra vào bằng IoT",
            "question": 6
          }
        },
        {
          "id": "exam212-written-7",
          "stem": "Chọn một chức năng khác đăng nhập và đăng xuất. Dùng các lớp ở câu 6 để mô tả chi tiết chức năng đó bằng một trong ba sơ đồ UML — tuần tự, hoạt động hoặc trạng thái.",
          "answer": "Ví dụ, vẽ sơ đồ tuần tự cho check-in. Trình tự ba bước đầu là dữ kiện bắt buộc của đề.\n\n1. CheckInController chuyển mã cho CheckInService. Dịch vụ gọi IdentityGateway để nhận dạng và tra thông tin tiêm chủng.\n2. TemperatureSensor trả kết quả đo thân nhiệt.\n3. MaskAiGateway trả kết quả kiểm tra khẩu trang.\n4. CheckInService xác định màu cảnh báo và gọi LedController. EventRepository lưu lượt vào trước khi đồng bộ.\n\nDùng khung **alt** để biểu diễn các trường hợp khách vãng lai, mã lỗi, AI phản hồi quá chậm và các mức cảnh báo khác nhau.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-43.pdf",
            "page": 2,
            "label": "Đề tham khảo 212 · Kiểm soát ra vào bằng IoT",
            "question": 7
          }
        }
      ],
      "durationNote": "Tài liệu tham khảo không ghi thời lượng.",
      "description": "Mô tả cách máy IoT nhận dạng người vào trường, chọn màu đèn và đồng bộ dữ liệu. Đề tham khảo không quy định thời gian làm bài."
    },
    {
      "id": "exam221",
      "title": "Cuối kỳ 221 · Chấm bài tập lớn",
      "path": "Exam-44.pdf",
      "duration": 120,
      "questionIds": [],
      "context": "Đại học Bách Khoa cần một hệ thống chấm bài tập lớn cho sinh viên. Người dùng đăng nhập qua dịch vụ xác thực tập trung (CAS). Hệ thống lấy danh sách lớp từ hệ thống Đăng ký môn học của Phòng Đào tạo. Giảng viên và sinh viên thấy các lớp đang mở trong học kỳ hiện tại. Lớp của học kỳ trước hoặc sau có thể hiển thị ở trạng thái chưa kích hoạt.\n\n**Giao bài**\nGiảng viên tạo bài tập cho từng lớp, ghi yêu cầu, hạn nộp, hình thức cá nhân hay nhóm, hệ số điểm và định dạng tệp. Giảng viên cũng quyết định có cho phép nộp trễ hoặc nộp nhiều lần hay không. Danh sách việc cần làm hiển thị hạn nộp, trạng thái mở hoặc đóng và số bài nộp đã được chấp nhận.\n\n**Chấm nhanh**\nGiảng viên có thể lọc bài vi phạm quy định, xem nội dung, ghi chú và cho điểm. Mỗi bài tập dùng một trong ba thang điểm do giảng viên chọn trước, gồm đạt hoặc không đạt, điểm chữ A–F và điểm số 0–10. Khi lưu điểm thành công, hệ thống hiển thị bài tiếp theo. Trợ giảng có thể ghi chú và chấm các bài được phân công.\n\n**Theo dõi kết quả**\nSinh viên nhận thông báo khi nộp thành công, nộp thất bại hoặc bài đã được chấm. Bài nộp trễ có dấu riêng. Mục “Tiến trình học tập” hiển thị từng bài tập, số lần nộp và điểm nếu có. Với môn đã kết thúc, điểm cuối kỳ được lấy từ hệ thống Đăng ký môn học.\n\n**Phúc khảo**\nSinh viên gửi yêu cầu kèm tiêu đề, tên môn, mã môn, học kỳ và tài liệu liên quan. Hệ thống thông báo cho người phụ trách xử lý.\n\n**Quản trị và vận hành**\nChỉ quản trị viên được tạo tài khoản, tạo trang môn học và phân quyền. Họ có thể xem báo cáo về môn học, thành viên, phân bố điểm và các yêu cầu trong môn. Giao diện phải dễ sử dụng và hỗ trợ thiết bị di động. Mọi thông báo đều là thông báo đẩy (push notification). Hệ thống Chấm nhanh phải được sao lưu 6 tháng một lần.",
      "written": [
        {
          "id": "exam221-written-1",
          "stem": "Nêu 3 yêu cầu phi chức năng của hệ thống chấm bài.",
          "answer": "1. **Tính dễ sử dụng.** Có thể kiểm tra bằng cách cho sinh viên mới tự tìm và nộp bài, rồi đo tỉ lệ hoàn thành mà không cần trợ giúp.\n2. **Hỗ trợ thiết bị di động.** Kiểm tra xem sinh viên có đọc được đề, chọn tệp và nộp bài trên các kích thước màn hình cần hỗ trợ hay không.\n3. **Sao lưu.** Hệ thống Chấm nhanh phải được sao lưu 6 tháng một lần. Kiểm tra lịch tạo bản sao và thử khôi phục dữ liệu.\n\nĐề đã nêu chu kỳ 6 tháng. Nếu bổ sung tỉ lệ hoàn thành tối thiểu hay kích thước màn hình cụ thể, hãy đánh dấu đó là giả định.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-44.pdf",
            "page": 2,
            "label": "Cuối kỳ 221 · Chấm bài tập lớn",
            "question": 1
          }
        },
        {
          "id": "exam221-written-2",
          "stem": "Vẽ sơ đồ ca sử dụng cho toàn hệ thống. Sau đó, chọn một ca và viết kịch bản gồm tác nhân, mục tiêu, điều kiện trước và sau, luồng chính và các trường hợp khác.",
          "answer": "Vẽ khung bao quanh hệ thống chấm bài. Đặt các tác nhân bên ngoài và nối từng vai trò với những việc họ được phép làm.\n\n• **Sinh viên** xem lớp, nộp bài, xem tiến trình và điểm, gửi yêu cầu phúc khảo.\n• **Giảng viên** xem lớp, tạo bài tập, đặt quy định nộp bài, theo dõi bài nộp và chấm nhanh.\n• **Trợ giảng** ghi chú và chấm bài trong phạm vi được phân công. Người phụ trách nhận và xử lý yêu cầu phúc khảo.\n• **Quản trị viên** tạo tài khoản và trang môn học, phân quyền và xem báo cáo.\n• **CAS** xác thực tài khoản. **Hệ thống Đăng ký môn học** cung cấp danh sách lớp và điểm cuối kỳ.\n\n**Kịch bản mẫu cho Chấm nhanh**\nGiảng viên hoặc trợ giảng muốn chấm một loạt bài. Người chấm đã đăng nhập, có quyền chấm và có ít nhất một bài trong danh sách.\n\n1. Người chấm chọn bài tập và bộ lọc. Hệ thống mở bài đầu tiên.\n2. Người chấm nhập ghi chú, chọn điểm theo thang đã cấu hình rồi bấm lưu.\n3. Hệ thống kiểm tra điểm, lưu điểm cùng ghi chú, chuyển trạng thái sang “Đã chấm” và gửi thông báo cho sinh viên.\n4. Hệ thống mở bài tiếp theo hoặc báo đã hết bài.\n\nNếu điểm không hợp lệ hoặc lưu thất bại, hệ thống báo lỗi và giữ nguyên bài hiện tại. Sau khi thành công, điểm và ghi chú phải gắn đúng với bài vừa chấm.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-44.pdf",
            "page": 2,
            "label": "Cuối kỳ 221 · Chấm bài tập lớn",
            "question": 2
          }
        },
        {
          "id": "exam221-written-3",
          "stem": "Khi thiết kế chi tiết, bạn cần những lớp dữ liệu (entity class) nào?",
          "answer": "**Người dùng và lớp học.** User, Role, Semester, Course, ClassSection và Enrollment thể hiện người dùng, vai trò, học kỳ, môn học, lớp và việc ghi danh. Với bài nhóm, thêm StudentGroup và GroupMembership.\n\n**Bài tập và lần nộp.** Assignment lưu hạn nộp, hình thức cá nhân hoặc nhóm, hệ số điểm, định dạng tệp, quy định nộp trễ, số lần được nộp và thang điểm. Mỗi Submission là một lần nộp cho một Assignment, gắn với người hoặc nhóm nộp và các tệp UploadedFile.\n\n**Kết quả.** Grade lưu điểm, Comment lưu ghi chú và Appeal lưu yêu cầu phúc khảo. Với điểm cuối kỳ, cần biết điểm thuộc môn nào, học kỳ nào và được nhập từ nguồn nào.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-44.pdf",
            "page": 2,
            "label": "Cuối kỳ 221 · Chấm bài tập lớn",
            "question": 3
          }
        },
        {
          "id": "exam221-written-4",
          "stem": "Dùng lại các lớp ở câu 3 và bổ sung lớp nghiệp vụ, lớp giao diện khi cần. Vẽ sơ đồ lớp chi tiết, sắp xếp theo mẫu MVC hoặc một mô hình phù hợp khác. Ghi kiểu dữ liệu của thuộc tính và tham số, cùng phạm vi truy cập của thuộc tính và phương thức.",
          "answer": "Một cách sắp xếp theo mẫu MVC là chia các lớp thành ba nhóm.\n\n• **Model** chứa dữ liệu và quy tắc nghiệp vụ. Ví dụ, Submission có −id: UUID, −submittedAt: DateTime và −status: SubmissionStatus. Một Assignment có thể nhận nhiều Submission. Mỗi Submission có thể chưa có điểm hoặc có một Grade hiện hành (0..1).\n• **View** gồm AssignmentView để xem bài tập và QuickGradeView để hiển thị bài nộp, nhập điểm và ghi chú.\n• **Controller** gồm AssignmentController và GradingController để tiếp nhận thao tác từ giao diện.\n\nGradingController có thể gọi GradingService qua +grade(submissionId: UUID, value: GradeValue, note: String, graderId: UUID): Grade. Dịch vụ này dùng SubmissionRepository để tìm và lưu bài. Dấu − chỉ phạm vi riêng tư, dấu + chỉ phạm vi công khai.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-44.pdf",
            "page": 2,
            "label": "Cuối kỳ 221 · Chấm bài tập lớn",
            "question": 4
          }
        },
        {
          "id": "exam221-written-5",
          "stem": "Chọn một chức năng khác đăng nhập và đăng xuất. Dùng các lớp ở câu 4 để mô tả chi tiết chức năng đó bằng một trong ba sơ đồ UML — tuần tự, hoạt động hoặc trạng thái.",
          "answer": "Ví dụ, vẽ sơ đồ tuần tự cho Chấm nhanh.\n\n1. Giảng viên nhập điểm và ghi chú trên QuickGradeView rồi bấm lưu.\n2. QuickGradeView gửi mã bài, điểm và ghi chú cho GradingController. Bộ điều khiển gọi GradingService.grade() với cả mã người chấm.\n3. GradingService lấy bài qua SubmissionRepository, kiểm tra quyền chấm và đối chiếu điểm với thang đã chọn.\n4. Nếu hợp lệ, lưu điểm, ghi chú và trạng thái “Đã chấm” trong cùng một giao dịch. Sau khi lưu thành công, gửi thông báo đẩy và mở bài tiếp theo.\n\nDùng khung **alt** cho các kết quả khác nhau. Nếu sai thang điểm hoặc lưu thất bại, báo lỗi và giữ bài hiện tại. Nếu đã chấm bài cuối, thông báo hoàn tất.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-44.pdf",
            "page": 2,
            "label": "Cuối kỳ 221 · Chấm bài tập lớn",
            "question": 5
          }
        },
        {
          "id": "exam221-written-6",
          "stem": "Thiết kế 3 ca kiểm thử (test case) cho Chấm nhanh. Với mỗi ca, nêu mục đích, môi trường, dữ liệu đầu vào, thao tác và kết quả mong đợi.",
          "answer": "**Môi trường chung.** Dùng hệ thống thử nghiệm, tài khoản giảng viên được phép chấm và hai bài chưa có điểm. Giả sử thang 0–10 cho phép nhập điểm thập phân. Đưa dữ liệu về trạng thái ban đầu trước mỗi ca.\n\n**Ca 1 — Lưu điểm hợp lệ.** Mở bài thứ nhất, nhập 8,5 và ghi chú “Cần bổ sung ví dụ”, rồi bấm lưu. Điểm và ghi chú phải gắn với bài thứ nhất. Bài chuyển sang “Đã chấm”, sinh viên nhận thông báo và màn hình mở bài thứ hai.\n\n**Ca 2 — Điểm vượt giới hạn.** Nhập 10,01 và bấm lưu. Hệ thống phải báo điểm vượt thang, giữ nguyên điểm và trạng thái cũ, đồng thời giữ bài thứ nhất trên màn hình.\n\n**Ca 3 — Lưu thất bại.** Trên môi trường có thể mô phỏng lỗi cơ sở dữ liệu, nhập 8,5 rồi cho thao tác lưu thất bại. Hệ thống phải báo lỗi, không đánh dấu “Đã chấm”, không gửi thông báo thành công và không chuyển bài.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-44.pdf",
            "page": 2,
            "label": "Cuối kỳ 221 · Chấm bài tập lớn",
            "question": 6
          }
        }
      ],
      "description": "Phân tích yêu cầu, thiết kế sơ đồ UML và viết 3 ca kiểm thử cho chức năng Chấm nhanh. Các lời giải dùng để tự đối chiếu."
    },
    {
      "id": "exam231",
      "title": "Cuối kỳ 231 · Mã đề 1234",
      "path": "Exam-45.pdf",
      "duration": 90,
      "questionIds": [
        "exam231-1",
        "exam231-2",
        "exam231-3",
        "exam231-4",
        "exam231-5",
        "exam231-6",
        "exam231-7",
        "exam231-8",
        "exam231-9",
        "exam231-10",
        "exam231-11",
        "exam231-12",
        "exam231-13",
        "exam231-14",
        "exam231-15",
        "exam231-16",
        "exam231-17",
        "exam231-18",
        "exam231-19",
        "exam231-20",
        "exam231-21",
        "exam231-22",
        "exam231-23",
        "exam231-24",
        "exam231-25",
        "exam231-26",
        "exam231-27",
        "exam231-28",
        "exam231-29",
        "exam231-30",
        "exam231-31",
        "exam231-32",
        "exam231-33",
        "exam231-34",
        "exam231-35",
        "exam231-36",
        "exam231-37",
        "exam231-38",
        "exam231-39",
        "exam231-40",
        "exam231-41",
        "exam231-42",
        "exam231-43",
        "exam231-44",
        "exam231-45"
      ],
      "written": [
        {
          "id": "exam231-written-1",
          "stem": "Vẽ sơ đồ ca sử dụng (use case diagram) cho toàn bộ hệ thống chấm bài tập lớn.",
          "answer": "Vẽ khung bao quanh hệ thống chấm bài. Đặt các tác nhân bên ngoài và nối từng vai trò với những việc họ được phép làm.\n\n• **Sinh viên** xem lớp, nộp bài, xem tiến trình và điểm, gửi yêu cầu phúc khảo.\n• **Giảng viên** xem lớp, tạo bài tập, đặt quy định nộp bài, theo dõi bài nộp và chấm nhanh.\n• **Trợ giảng** ghi chú và chấm bài trong phạm vi được phân công. Người phụ trách nhận và xử lý yêu cầu phúc khảo.\n• **Quản trị viên** tạo tài khoản và trang môn học, phân quyền và xem báo cáo.\n• **CAS** xác thực tài khoản. **Hệ thống Đăng ký môn học** cung cấp danh sách lớp và điểm cuối kỳ.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-45.pdf",
            "page": 7,
            "label": "Cuối kỳ 231 · Mã đề 1234",
            "question": 1
          }
        },
        {
          "id": "exam231-written-2",
          "stem": "Vẽ sơ đồ lớp chi tiết, sắp xếp theo mẫu MVC hoặc một mô hình phù hợp khác. Ghi kiểu dữ liệu của thuộc tính và tham số, cùng phạm vi truy cập của thuộc tính và phương thức.",
          "answer": "**Người dùng và lớp học.** User, Role, Semester, Course, ClassSection và Enrollment thể hiện người dùng, vai trò, học kỳ, môn học, lớp và việc ghi danh. Với bài nhóm, thêm StudentGroup và GroupMembership.\n\n**Bài tập và lần nộp.** Assignment lưu hạn nộp, hình thức cá nhân hoặc nhóm, hệ số điểm, định dạng tệp, quy định nộp trễ, số lần được nộp và thang điểm. Mỗi Submission là một lần nộp cho một Assignment, gắn với người hoặc nhóm nộp và các tệp UploadedFile.\n\n**Kết quả.** Grade lưu điểm, Comment lưu ghi chú và Appeal lưu yêu cầu phúc khảo. Với điểm cuối kỳ, cần biết điểm thuộc môn nào, học kỳ nào và được nhập từ nguồn nào.\n\nMột cách sắp xếp theo mẫu MVC là chia các lớp thành ba nhóm.\n\n• **Model** chứa dữ liệu và quy tắc nghiệp vụ. Ví dụ, Submission có −id: UUID, −submittedAt: DateTime và −status: SubmissionStatus. Một Assignment có thể nhận nhiều Submission. Mỗi Submission có thể chưa có điểm hoặc có một Grade hiện hành (0..1).\n• **View** gồm AssignmentView để xem bài tập và QuickGradeView để hiển thị bài nộp, nhập điểm và ghi chú.\n• **Controller** gồm AssignmentController và GradingController để tiếp nhận thao tác từ giao diện.\n\nGradingController có thể gọi GradingService qua +grade(submissionId: UUID, value: GradeValue, note: String, graderId: UUID): Grade. Dịch vụ này dùng SubmissionRepository để tìm và lưu bài. Dấu − chỉ phạm vi riêng tư, dấu + chỉ phạm vi công khai.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-45.pdf",
            "page": 7,
            "label": "Cuối kỳ 231 · Mã đề 1234",
            "question": 2
          }
        },
        {
          "id": "exam231-written-3",
          "stem": "Chọn một chức năng khác đăng nhập và đăng xuất. Dùng các lớp ở câu 2 để mô tả chi tiết chức năng đó bằng một trong ba sơ đồ UML — tuần tự, hoạt động hoặc trạng thái.",
          "answer": "Ví dụ, vẽ sơ đồ tuần tự cho Chấm nhanh.\n\n1. Giảng viên nhập điểm và ghi chú trên QuickGradeView rồi bấm lưu.\n2. QuickGradeView gửi mã bài, điểm và ghi chú cho GradingController. Bộ điều khiển gọi GradingService.grade() với cả mã người chấm.\n3. GradingService lấy bài qua SubmissionRepository, kiểm tra quyền chấm và đối chiếu điểm với thang đã chọn.\n4. Nếu hợp lệ, lưu điểm, ghi chú và trạng thái “Đã chấm” trong cùng một giao dịch. Sau khi lưu thành công, gửi thông báo đẩy và mở bài tiếp theo.\n\nDùng khung **alt** cho các kết quả khác nhau. Nếu sai thang điểm hoặc lưu thất bại, báo lỗi và giữ bài hiện tại. Nếu đã chấm bài cuối, thông báo hoàn tất.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-45.pdf",
            "page": 7,
            "label": "Cuối kỳ 231 · Mã đề 1234",
            "question": 3
          }
        },
        {
          "id": "exam231-written-4",
          "stem": "Thiết kế giao diện trên màn hình máy tính cho một chức năng tự chọn, trừ đăng ký và đăng nhập.",
          "answer": "Chẳng hạn, chọn màn hình **Chấm nhanh** và phác thảo bố cục như sau.\n\n• **Phía trên** cho phép chọn lớp, bài tập và lọc các bài vi phạm quy định.\n• **Bên trái** là danh sách bài nộp, kèm tên sinh viên, mã bài, số lần nộp, trạng thái và dấu nộp trễ.\n• **Ở giữa** hiển thị nội dung bài đang chấm.\n• **Bên phải** có ô nhập điểm theo đúng thang, vùng ghi chú và nút “Lưu và chuyển bài”.\n\nVẽ thêm trường hợp nhập điểm 11 trên thang 0–10. Đặt thông báo lỗi ngay cạnh ô điểm, giữ nguyên ghi chú và bài đang mở để người chấm sửa lại.",
          "answerOrigin": "authored-guide",
          "source": {
            "path": "Exam-45.pdf",
            "page": 7,
            "label": "Cuối kỳ 231 · Mã đề 1234",
            "question": 4
          }
        }
      ],
      "context": "Đại học Bách Khoa cần một hệ thống chấm bài tập lớn cho sinh viên. Người dùng đăng nhập qua dịch vụ xác thực tập trung (CAS). Hệ thống lấy danh sách lớp từ hệ thống Đăng ký môn học của Phòng Đào tạo. Giảng viên và sinh viên thấy các lớp đang mở trong học kỳ hiện tại. Lớp của học kỳ trước hoặc sau có thể hiển thị ở trạng thái chưa kích hoạt.\n\n**Giao bài**\nGiảng viên tạo bài tập cho từng lớp, ghi yêu cầu, hạn nộp, hình thức cá nhân hay nhóm, hệ số điểm và định dạng tệp. Giảng viên cũng quyết định có cho phép nộp trễ hoặc nộp nhiều lần hay không. Danh sách việc cần làm hiển thị hạn nộp, trạng thái mở hoặc đóng và số bài nộp đã được chấp nhận.\n\n**Chấm nhanh**\nGiảng viên có thể lọc bài vi phạm quy định, xem nội dung, ghi chú và cho điểm. Mỗi bài tập dùng một trong ba thang điểm do giảng viên chọn trước, gồm đạt hoặc không đạt, điểm chữ A–F và điểm số 0–10. Khi lưu điểm thành công, hệ thống hiển thị bài tiếp theo. Trợ giảng có thể ghi chú và chấm các bài được phân công.\n\n**Theo dõi kết quả**\nSinh viên nhận thông báo khi nộp thành công, nộp thất bại hoặc bài đã được chấm. Bài nộp trễ có dấu riêng. Mục “Tiến trình học tập” hiển thị từng bài tập, số lần nộp và điểm nếu có. Với môn đã kết thúc, điểm cuối kỳ được lấy từ hệ thống Đăng ký môn học.\n\n**Phúc khảo**\nSinh viên gửi yêu cầu kèm tiêu đề, tên môn, mã môn, học kỳ và tài liệu liên quan. Hệ thống thông báo cho người phụ trách xử lý.\n\n**Quản trị và vận hành**\nChỉ quản trị viên được tạo tài khoản, tạo trang môn học và phân quyền. Họ có thể xem báo cáo về môn học, thành viên, phân bố điểm và các yêu cầu trong môn. Giao diện phải dễ sử dụng và hỗ trợ thiết bị di động. Mọi thông báo đều là thông báo đẩy (push notification). Hệ thống Chấm nhanh phải được sao lưu 6 tháng một lần.",
      "description": "Đề gốc gồm 45 câu trắc nghiệm (6 điểm) và 4 câu tự luận (4 điểm). Trang web chấm 41 câu trắc nghiệm. Các câu 12, 21, 35 và 37 chỉ để tham khảo vì đề hoặc đáp án chưa rõ."
    },
    {
      "id": "guide181",
      "title": "Bài giải tham khảo 181 · Nhà thông minh",
      "path": "Exam-38.pdf",
      "duration": null,
      "questionIds": [],
      "written": [
        {
          "stem": "Khi đọc bài giải nhà thông minh, bạn nên kiểm tra lại những gì?",
          "answer": "Tác giả tự đánh giá độ chính xác của bài giải ở mức thấp. Hãy dùng bài này để xem cách trình bày rồi tự đối chiếu với tình huống ở đề 181.\n\n1. Với mỗi yêu cầu phi chức năng, kiểm tra xem ngưỡng đo có trong đề hay do người giải đề xuất. Số ngôn ngữ hỗ trợ, kích thước tệp và thời gian phản hồi là ví dụ về các giả định.\n2. Khi xem sơ đồ ca sử dụng, xác định ai đứng ngoài hệ thống và ai thực hiện từng chức năng.\n3. Đối chiếu các lớp dữ liệu, thành phần kiến trúc và sơ đồ mô tả hoạt động. Chẳng hạn, khi có lệnh bật đèn, lớp nào nhận lệnh và lớp nào ghi lại kết quả?"
        }
      ],
      "description": "Người viết lưu ý rằng bài giải có thể còn nhiều sai sót. Hãy thử tìm những giả định cần kiểm tra lại khi giải đề 181."
    },
    {
      "id": "scan211sol",
      "title": "Bài giải tham khảo 211 · Phòng thực hành",
      "path": "Exam-40.pdf",
      "questionIds": [],
      "kind": "reference",
      "description": "Xem cách người giải đi từ yêu cầu đặt phòng đến sơ đồ hoạt động. Nội dung tóm tắt từ bản nháp viết tay, chưa có xác nhận chính thức.",
      "written": [
        {
          "title": "Trang 1 · Phân tích đầu bài",
          "page": 1,
          "answer": "Bản nháp nêu bốn vai trò trong trường gồm sinh viên, người quản lý phòng, trưởng khoa và thư ký khoa. Họ tham gia đặt lịch, duyệt lịch, mở cửa khẩn cấp hoặc nhận báo cáo.\n\nĐầu đọc thẻ, camera và máy chủ phối hợp với SSO, PC-Covid và dịch vụ AI để xác thực, kiểm tra thông tin tiêm chủng và đếm người. Khi phát hiện lượt vào bất thường, hệ thống phát loa và gửi email.",
          "source": {
            "path": "Exam-40.pdf",
            "page": 1,
            "label": "Bài giải tham khảo 211 · Phòng thực hành"
          },
          "answerOrigin": "source",
          "referenceOnly": true,
          "stem": "Ai sử dụng hệ thống và những thiết bị nào tham gia kiểm soát cửa?"
        },
        {
          "title": "Trang 2 · Kịch bản xem và đặt lịch",
          "page": 2,
          "answer": "Sau khi đăng nhập qua SSO, sinh viên mở mục đặt lịch. Hệ thống hiển thị cơ sở, dãy phòng, phòng, giờ và các lịch đã có.\n\nSinh viên lọc kết quả, chọn phòng, nhập ngày, giờ bắt đầu, giờ kết thúc và ghi chú rồi xác nhận. Hệ thống kiểm tra và báo kết quả. Bản nháp cũng xét việc đổi lựa chọn, hủy thao tác, trùng lịch và lỗi xử lý.",
          "source": {
            "path": "Exam-40.pdf",
            "page": 2,
            "label": "Bài giải tham khảo 211 · Phòng thực hành"
          },
          "answerOrigin": "source",
          "referenceOnly": true,
          "stem": "Kịch bản xem và đặt phòng bắt đầu và kết thúc như thế nào?"
        },
        {
          "title": "Trang 3 · Sơ đồ ca sử dụng",
          "page": 3,
          "answer": "Sinh viên xem phòng, đặt hoặc hủy lịch và quét mã để vào phòng. Người quản lý duyệt lịch và mở cửa khẩn cấp. Sơ đồ còn thể hiện kiểm tra tiêm chủng, đếm người, cảnh báo và hai loại báo cáo.\n\nBản nháp ghi 13 ca sử dụng và 8 tác nhân. Khi tự vẽ, hãy kiểm tra lại ranh giới hệ thống và chiều mũi tên include, extend. Số lượng trong bản nháp chỉ dùng để tham khảo.",
          "source": {
            "path": "Exam-40.pdf",
            "page": 3,
            "label": "Bài giải tham khảo 211 · Phòng thực hành"
          },
          "answerOrigin": "source",
          "referenceOnly": true,
          "stem": "Sơ đồ ca sử dụng phân quyền cho sinh viên và người quản lý ra sao?"
        },
        {
          "title": "Trang 4 · Kiến trúc và lớp",
          "page": 4,
          "answer": "Giao diện web chuyển yêu cầu cho LabSystemService. Dịch vụ này kết nối SSO, PC-Covid, AI và RoomController. RoomController phụ trách camera, đầu đọc thẻ, cửa và loa.\n\nNhóm lớp dữ liệu mô tả cơ sở, dãy phòng, phòng, lịch, các lượt đặt hoặc hủy, nhật ký sử dụng và báo cáo. Bản nháp tách Person thành sinh viên và người quản lý. Nhánh đặt phòng gồm ViewDatPhong, DatPhongController và DatPhongDB. Khi luyện, hãy bổ sung kiểu dữ liệu, tham số và phạm vi truy cập.",
          "source": {
            "path": "Exam-40.pdf",
            "page": 4,
            "label": "Bài giải tham khảo 211 · Phòng thực hành"
          },
          "answerOrigin": "source",
          "referenceOnly": true,
          "stem": "Kiến trúc và các lớp trong bản nháp liên hệ với nhau thế nào?"
        },
        {
          "title": "Trang 5 · Hoạt động xem và đặt phòng",
          "page": 5,
          "answer": "Chia sơ đồ hoạt động thành hai làn, một cho sinh viên và một cho hệ thống. Sinh viên xem phòng, xem lịch và chọn ca. Hệ thống kiểm tra lịch, trả về cho sinh viên chọn lại nếu bị trùng hoặc tiếp tục kiểm tra và lưu nếu hợp lệ. Sinh viên xem lại lịch đã đặt.\n\nKhi vẽ lại, bổ sung điều kiện trên từng nhánh, chẳng hạn [trùng lịch] và [còn chỗ]. Bản nháp chưa mô tả đủ bước kiểm tra quyền và sức chứa.",
          "source": {
            "path": "Exam-40.pdf",
            "page": 5,
            "label": "Bài giải tham khảo 211 · Phòng thực hành"
          },
          "answerOrigin": "source",
          "referenceOnly": true,
          "stem": "Làm sao để vẽ rõ các nhánh quyết định khi đặt phòng?"
        }
      ],
      "source": {
        "path": "Exam-40.pdf",
        "page": 1,
        "label": "Bài giải tham khảo 211 · Phòng thực hành"
      },
      "duration": 100,
      "context": "Bản nháp gồm 5 trang về tình huống trong đề 211. Khi đối chiếu, hãy nhớ ba dữ kiện của đề. Sinh viên phải tiêm ít nhất 2 mũi, mỗi phòng có tối đa 5 sinh viên và việc quản lý tài khoản thuộc hệ thống SSO của trường."
    },
    {
      "id": "scan20222sol",
      "title": "Bài giải tham khảo 20222 · Dịch vụ in thông minh",
      "path": "Exam-47.pdf",
      "questionIds": [],
      "kind": "reference",
      "description": "Luyện phân tích chức năng in tài liệu, thiết kế kiến trúc và sơ đồ tuần tự. Tài liệu chỉ có bản nháp lời giải, thiếu đề bài đầy đủ.",
      "written": [
        {
          "title": "Trang 1 · Phân tích chức năng và yêu cầu",
          "page": 1,
          "answer": "Sinh viên tải tài liệu lên, xem trước, chọn máy và thiết lập cách in. Họ có thể xem lịch sử, kiểm tra số trang còn lại và mua thêm trang. Cán bộ phụ trách quản lý máy in, cấu hình và báo cáo tháng hoặc năm.\n\nMỗi máy in có mã, nhãn hiệu, mẫu máy, mô tả và vị trí theo cơ sở, tòa nhà, phòng. Bản nháp đề xuất giới hạn tệp khoảng 3 MB và thời gian phản hồi 3–5 giây. Đây là ví dụ của người giải, chưa có đề gốc để xác nhận.",
          "source": {
            "path": "Exam-47.pdf",
            "page": 1,
            "label": "Bài giải tham khảo 20222 · Dịch vụ in thông minh"
          },
          "answerOrigin": "source",
          "referenceOnly": true,
          "stem": "Dịch vụ in thông minh cho sinh viên (SSPS) hỗ trợ những việc gì?"
        },
        {
          "title": "Trang 2 · Lược đồ use case",
          "page": 2,
          "answer": "Sinh viên đăng nhập, in tài liệu, xem lịch sử cá nhân, kiểm tra số dư và mua thêm trang. Cán bộ quản lý máy in, cấu hình, xem lịch sử toàn hệ thống và báo cáo.\n\nBản vẽ đặt SSO, BKPay, máy chủ in và dịch vụ ghi nhật ký, báo cáo bên ngoài SSPS. Trước khi dùng quan hệ extend, hãy xác định điều kiện khiến hành vi bổ sung xuất hiện.",
          "source": {
            "path": "Exam-47.pdf",
            "page": 2,
            "label": "Bài giải tham khảo 20222 · Dịch vụ in thông minh"
          },
          "answerOrigin": "source",
          "referenceOnly": true,
          "stem": "Những tác nhân nào cần nối với các ca sử dụng của SSPS?"
        },
        {
          "title": "Trang 3 · Kiến trúc phân lớp",
          "page": 3,
          "answer": "Bản nháp chia hệ thống thành bốn tầng, từ trên xuống dưới.\n\n1. **Giao diện** hiển thị trang web hoặc ứng dụng di động.\n2. **Xử lý yêu cầu** xác thực, kiểm tra quyền, điều hướng giữa các màn hình và kiểm tra dữ liệu đầu vào.\n3. **Nghiệp vụ** xử lý in, thanh toán, quản lý máy in, bảo mật, ghi nhật ký, lập báo cáo và nhập hoặc xuất dữ liệu.\n4. **Dữ liệu** quản lý giao dịch và lưu thông tin lâu dài trong cơ sở dữ liệu SSPS.",
          "source": {
            "path": "Exam-47.pdf",
            "page": 3,
            "label": "Bài giải tham khảo 20222 · Dịch vụ in thông minh"
          },
          "answerOrigin": "source",
          "referenceOnly": true,
          "stem": "Mỗi tầng trong kiến trúc SSPS phụ trách công việc gì?"
        },
        {
          "title": "Trang 4 · Thiết kế lớp và ca kiểm thử",
          "page": 4,
          "answer": "PrintDocPage hiển thị nút tải tệp, nút in, danh sách máy in và cấu hình. PrintHandle xử lý thao tác mở trang, tải tệp, thay máy và thay cấu hình. Printer, Location và Config lưu dữ liệu. PrintService đưa yêu cầu vào hàng đợi rồi chuyển đến máy in.\n\n**Ca kiểm thử trong bản nháp.** Sinh viên đã đăng nhập và mở trang in. Trang phải tải được danh sách máy, các tùy chọn cấu hình và các nút thao tác. Khi tự luyện, hãy thêm kiểu dữ liệu cho các lớp và thử cả tình huống tải danh sách thất bại.",
          "source": {
            "path": "Exam-47.pdf",
            "page": 4,
            "label": "Bài giải tham khảo 20222 · Dịch vụ in thông minh"
          },
          "answerOrigin": "source",
          "referenceOnly": true,
          "stem": "Các lớp nào tham gia khi sinh viên mở trang in và bạn sẽ kiểm thử ra sao?"
        },
        {
          "title": "Trang 5 · Lược đồ tuần tự in tài liệu",
          "page": 5,
          "answer": "1. Sinh viên mở PrintDocPage. Bộ điều khiển lấy danh sách máy in và cấu hình rồi cập nhật giao diện.\n2. Sinh viên tải tệp lên. Hệ thống kiểm tra tệp, sau đó sinh viên chọn máy in và có thể đổi cấu hình. Dùng khung **opt** cho bước tùy chọn này.\n3. Khi sinh viên chọn in, hệ thống kiểm tra yêu cầu, đưa vào hàng đợi, gửi đến máy chủ in và trả trạng thái.\n\nKhi tự vẽ, hãy thống nhất tên bộ điều khiển giữa sơ đồ lớp và sơ đồ tuần tự. Bổ sung các nhánh tệp sai định dạng, thiếu số dư, máy in bận hoặc gặp lỗi.",
          "source": {
            "path": "Exam-47.pdf",
            "page": 5,
            "label": "Bài giải tham khảo 20222 · Dịch vụ in thông minh"
          },
          "answerOrigin": "source",
          "referenceOnly": true,
          "stem": "Trên sơ đồ tuần tự, một yêu cầu in đi qua những bước nào?"
        }
      ],
      "source": {
        "path": "Exam-47.pdf",
        "page": 1,
        "label": "Bài giải tham khảo 20222 · Dịch vụ in thông minh"
      },
      "duration": 100,
      "context": "Dịch vụ in thông minh cho sinh viên (Student Smart Printing Service, viết tắt là SSPS) cho phép sinh viên gửi tài liệu đến máy in của trường. Các mục sau tóm tắt 5 trang viết tay. Những điều người giải giả định cần được kiểm tra lại nếu có đề gốc."
    },
    {
      "id": "mark191",
      "title": "Thang điểm cuối kỳ và đồ án học kỳ 191",
      "path": "Exam-46.pdf",
      "duration": null,
      "questionIds": [],
      "written": [
        {
          "stem": "Câu 1 và 2 đánh giá yêu cầu và sơ đồ ca sử dụng như thế nào?",
          "answer": "**Câu 1 — 1,5 điểm.** Bảng chấm cho 0,5 điểm nếu chỉ có một yêu cầu hoặc yêu cầu quá chung chung. Hai yêu cầu chi tiết được 0,75 điểm, ba đến bốn yêu cầu được 1 điểm và năm yêu cầu được 1,5 điểm.\n\n**Câu 2 — 1,5 điểm.** Tác nhân chiếm 0,5 điểm và các ca sử dụng chiếm 1 điểm.\n\nTrong phần đánh giá đồ án riêng, yêu cầu phi chức năng cần có cách kiểm thử hoặc theo dõi được."
        },
        {
          "stem": "Khi tự chấm kiến trúc và sơ đồ lớp, cần kiểm tra những gì?",
          "answer": "**Câu 3 và 4 — 1,5 điểm.** Liệt kê đủ thành phần kiến trúc được 0,5 điểm. Sơ đồ kiến trúc chiếm 1 điểm. Để đạt mức cao nhất, kiến trúc cần phù hợp và có chú thích rõ ý nghĩa các đường nối.\n\n**Câu 5 và 6 — 2,5 điểm.** Liệt kê đủ lớp dữ liệu được 0,5 điểm. Sơ đồ lớp chiếm 2 điểm. Nếu chỉ vẽ các lớp dữ liệu, phần sơ đồ được 0,5 điểm. Để đạt mức cao hơn, bổ sung lớp nghiệp vụ, lớp giao diện và mô tả chi tiết thuộc tính, phương thức."
        },
        {
          "stem": "Sơ đồ mô tả hành vi và các ca kiểm thử được chấm ra sao?",
          "answer": "**Câu 7 — 1,5 điểm.** Sơ đồ tổng quát, đơn giản được 0,5 điểm. Mức cao nhất đòi hỏi sơ đồ chi tiết và thể hiện được nhiều bước xử lý. Bảng chấm có ghi mức thưởng 0,25 điểm và mức trừ từ 0,25 đến 0,5 điểm khi có lỗi.\n\n**Câu 8 — 1,5 điểm.** Chỉ nêu một ca kiểm thử được 0,5 điểm. Muốn đạt mức cao nhất, cần bao quát các tình huống và ghi dữ liệu hoặc cấu hình kiểm thử cụ thể.\n\nCác mức điểm này áp dụng cho đề cuối kỳ 191. Đề của học kỳ khác có thể dùng thang điểm khác."
        }
      ],
      "description": "Tự chấm 8 câu của đề cuối kỳ theo thang 10 điểm. Phần đánh giá đồ án có tiêu chí riêng."
    }
  ],
  "sources": [
    {
      "path": "Syllabus-01.pdf",
      "pages": 10,
      "title": "Đề cương CO3001 năm 2025",
      "group": "syllabus",
      "route": "#chapter/10"
    },
    {
      "path": "Quiz-02.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 01 · Nhập môn công nghệ phần mềm",
      "route": "#practice"
    },
    {
      "path": "Quiz-03.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 02.1 · Quy trình phát triển phần mềm",
      "route": "#practice"
    },
    {
      "path": "Quiz-04.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 02.2 · Chọn quy trình cho dự án",
      "route": "#practice"
    },
    {
      "path": "Quiz-05.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 03.1 · Yêu cầu và các bên liên quan",
      "route": "#practice"
    },
    {
      "path": "Quiz-06.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 03.2 · Phân loại yêu cầu qua tình huống",
      "route": "#practice"
    },
    {
      "path": "Quiz-07.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 04.1 · Thu thập và đặc tả yêu cầu",
      "route": "#practice"
    },
    {
      "path": "Quiz-08.pdf",
      "pages": 6,
      "group": "quiz",
      "title": "Quiz 04.2 · Phân tích ca sử dụng và đặc tả",
      "route": "#practice"
    },
    {
      "path": "Quiz-09.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 05.1 · Mô hình ngữ cảnh và tương tác",
      "route": "#practice"
    },
    {
      "path": "Quiz-10.pdf",
      "pages": 10,
      "group": "quiz",
      "title": "Quiz 05.2 · Đọc sơ đồ ca sử dụng và sơ đồ tuần tự",
      "route": "#practice"
    },
    {
      "path": "Quiz-11.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 06.1 · Mô hình cấu trúc và hành vi",
      "route": "#practice"
    },
    {
      "path": "Quiz-12.pdf",
      "pages": 12,
      "group": "quiz",
      "title": "Quiz 06.2 · Đọc sơ đồ lớp, hoạt động và trạng thái",
      "route": "#practice"
    },
    {
      "path": "Quiz-13.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 07.1 · Thiết kế kiến trúc",
      "route": "#practice"
    },
    {
      "path": "Quiz-14.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 07.2 · Chọn kiến trúc theo yêu cầu",
      "route": "#practice"
    },
    {
      "path": "Quiz-15.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 08.1 · Nguyên tắc thiết kế phần mềm",
      "route": "#practice"
    },
    {
      "path": "Quiz-16.pdf",
      "pages": 6,
      "group": "quiz",
      "title": "Quiz 08.2 · Thiết kế hướng đối tượng",
      "route": "#practice"
    },
    {
      "path": "Quiz-17.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 09.1 · Tái sử dụng và mẫu thiết kế",
      "route": "#practice"
    },
    {
      "path": "Quiz-18.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 09.2 · Áp dụng các mẫu thiết kế",
      "route": "#practice"
    },
    {
      "path": "Quiz-19.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 10.1 · Lập trình và tích hợp mã",
      "route": "#practice"
    },
    {
      "path": "Quiz-20.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 10.2 · Quy ước lập trình và xử lý ngoại lệ",
      "route": "#practice"
    },
    {
      "path": "Quiz-21.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 11.1 · Kiểm thử và bảo trì",
      "route": "#practice"
    },
    {
      "path": "Quiz-22.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 11.2 · Tình huống kiểm thử và cải tiến phần mềm",
      "route": "#practice"
    },
    {
      "path": "Quiz-23.pdf",
      "pages": 5,
      "group": "quiz",
      "title": "Quiz 12 · Agile, XP và Scrum",
      "route": "#practice"
    },
    {
      "path": "Slide-24.pdf",
      "pages": 25,
      "title": "Chương 1 · Nhập môn công nghệ phần mềm",
      "group": "slide",
      "route": "#chapter/1"
    },
    {
      "path": "Slide-25.pdf",
      "pages": 35,
      "title": "Chương 2 · Quy trình phần mềm",
      "group": "slide",
      "route": "#chapter/2"
    },
    {
      "path": "Slide-26.pdf",
      "pages": 38,
      "title": "Chương 3 · Phát triển linh hoạt",
      "group": "slide",
      "route": "#chapter/3"
    },
    {
      "path": "Slide-27.pdf",
      "pages": 65,
      "title": "Chương 4 · Kỹ nghệ yêu cầu",
      "group": "slide",
      "route": "#chapter/4"
    },
    {
      "path": "Slide-28.pdf",
      "pages": 61,
      "title": "Chương 5 · Mô hình hóa hệ thống",
      "group": "slide",
      "route": "#chapter/5"
    },
    {
      "path": "Slide-29.pdf",
      "pages": 47,
      "title": "Chương 6 · Thiết kế kiến trúc",
      "group": "slide",
      "route": "#chapter/6"
    },
    {
      "path": "Slide-30.pdf",
      "pages": 69,
      "title": "Chương 7 · Thiết kế và hiện thực",
      "group": "slide",
      "route": "#chapter/7"
    },
    {
      "path": "Slide-31.pdf",
      "pages": 27,
      "title": "Lập trình và tích hợp mã",
      "group": "slide",
      "route": "#lesson/7.5"
    },
    {
      "path": "Slide-32.pdf",
      "pages": 40,
      "title": "Chương 8 · Kiểm thử phần mềm",
      "group": "slide",
      "route": "#chapter/8"
    },
    {
      "path": "Slide-33.pdf",
      "pages": 28,
      "title": "Chương 9 · Tiến hóa và bảo trì",
      "group": "slide",
      "route": "#chapter/9"
    },
    {
      "path": "Slide-34.pdf",
      "pages": 34,
      "title": "Lập trình hướng đối tượng, phần 1",
      "group": "slide",
      "route": "#lesson/7.2"
    },
    {
      "path": "Slide-35.pdf",
      "pages": 43,
      "title": "Lập trình hướng đối tượng, phần 2",
      "group": "slide",
      "route": "#lesson/7.3"
    },
    {
      "path": "Slide-36.pdf",
      "pages": 7,
      "title": "Độ kết dính và mức phụ thuộc",
      "group": "slide",
      "route": "#lesson/6.1"
    },
    {
      "path": "Exam-37.pdf",
      "pages": 3,
      "title": "Đề 182 · Phòng học tự động",
      "group": "exam",
      "route": "#exam/scan182"
    },
    {
      "path": "Exam-38.pdf",
      "pages": 6,
      "title": "Bài giải tham khảo 181 · Nhà thông minh",
      "group": "exam",
      "route": "#exam/guide181"
    },
    {
      "path": "Exam-39.pdf",
      "pages": 2,
      "title": "Cuối kỳ 211 · Quản lý phòng thực hành",
      "group": "exam",
      "route": "#exam/exam211"
    },
    {
      "path": "Exam-40.pdf",
      "pages": 5,
      "title": "Bài giải tham khảo 211 · Phòng thực hành",
      "group": "exam",
      "route": "#exam/scan211sol"
    },
    {
      "path": "Exam-41.pdf",
      "pages": 2,
      "title": "Đề 181 · Nhà thông minh",
      "group": "exam",
      "route": "#exam/scan181"
    },
    {
      "path": "Exam-42.png",
      "title": "Đề 192 · Chấm bài tập tự động",
      "group": "exam",
      "route": "#exam/scan192"
    },
    {
      "path": "Exam-43.pdf",
      "pages": 2,
      "title": "Đề tham khảo 212 · Kiểm soát ra vào bằng IoT",
      "group": "exam",
      "route": "#exam/exam212"
    },
    {
      "path": "Exam-44.pdf",
      "pages": 2,
      "title": "Cuối kỳ 221 · Chấm bài tập lớn",
      "group": "exam",
      "route": "#exam/exam221"
    },
    {
      "path": "Exam-45.pdf",
      "pages": 8,
      "title": "Cuối kỳ 231 · Mã đề 1234",
      "group": "exam",
      "route": "#exam/exam231"
    },
    {
      "path": "Exam-46.pdf",
      "pages": 4,
      "title": "Thang điểm cuối kỳ và đồ án học kỳ 191",
      "group": "exam",
      "route": "#exam/mark191"
    },
    {
      "path": "Exam-47.pdf",
      "pages": 5,
      "title": "Bài giải tham khảo 20222 · Dịch vụ in thông minh",
      "group": "exam",
      "route": "#exam/scan20222sol"
    }
  ],
  "published": true
};
