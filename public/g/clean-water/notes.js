/**
 * Chip Lọc Nước Sạch · sổ học tập, [tiếng Việt, tiếng Anh] (docs/nghiep-vu/101-chip-goi-y-va-so-tay-hoc-tap.md).
 * tips: việc của từng máy, Chip mách khi chọn sai. found: mỗi chặng một điều. Nguồn: tài liệu 164.
 */
(function (root) {
    'use strict';
    var tips = {
        'settle': { title: ['Lắng: bùn đất chìm xuống', 'Settling: mud sinks'], text: ['Để nước đứng yên, hạt đất nặng chìm xuống đáy. Làm bước này trước thì các bước sau đỡ bị tắc.', 'Left to stand, heavy bits of soil sink. Doing this first keeps the later steps from clogging.'] },
        'sand': { title: ['Lọc cát giữ cặn nhỏ', 'Sand catches fine bits'], text: ['Nước chảy chậm qua cát thì cặn nhỏ bị giữ lại. Nước trong hơn nhưng vẫn cần khử trùng.', 'Water trickling through sand leaves fine bits behind. It looks clearer but still needs disinfecting.'] },
        'carbon': { title: ['Than hoạt tính giảm mùi, màu', 'Activated carbon cuts smell and colour'], text: ['Than hoạt tính có rất nhiều lỗ nhỏ giữ được nhiều chất gây mùi và màu. Nó không thay được khử trùng.', 'Activated carbon is full of tiny pores that hold many smells and colours. It does not replace disinfection.'] },
        'ro': { title: ['Màng RO chặn chất hoà tan', 'RO membranes stop dissolved matter'], text: ['Muối và một số chất như asen tan trong nước, cát không giữ được. Màng thẩm thấu ngược chặn được phần lớn.', 'Salt and some substances such as arsenic dissolve in water, so sand cannot hold them. A reverse osmosis membrane stops most of them.'] },
        'disinfect': { title: ['Khử trùng làm sau cùng', 'Disinfect last'], text: ['Đun sôi, clo hoặc đèn UV đúng cách diệt được vi trùng. Làm sau cùng để nước sạch không bị bẩn lại.', 'Boiling, chlorine or UV done properly kill germs. Do it last so clean water does not get dirty again.'] },
    };
    var found = {
     "stage-1": {
      "title": [
       "Suối trong veo",
       "Clear stream"
      ],
      "text": [
       "Nước trong veo vẫn có thể có vi khuẩn và virus. Mắt thường không nhìn thấy chúng.",
       "Crystal clear water can still carry bacteria and viruses. You cannot see them."
      ]
     },
     "stage-2": {
      "title": [
       "Nước mưa",
       "Rainwater"
      ],
      "text": [
       "Nước mưa đầu trận cuốn theo bụi bẩn trên mái, nên hứng bỏ đi. Nước hứng sau vẫn cần lọc và khử trùng.",
       "The first rain washes dirt off the roof, so let it run away. Rain caught later still needs filtering and disinfecting."
      ]
     },
     "stage-3": {
      "title": [
       "Sông đục",
       "Muddy river"
      ],
      "text": [
       "Để lắng và lọc trước giúp bước khử trùng hiệu quả hơn, vì vi trùng hết chỗ nấp trong cặn.",
       "Settling and filtering first helps disinfection work, because germs lose their hiding places in the dirt."
      ]
     },
     "stage-4": {
      "title": [
       "Giếng có mùi",
       "Smelly well"
      ],
      "text": [
       "Than hoạt tính giảm mùi và màu, nhưng không thay được khử trùng.",
       "Activated carbon reduces smell and colour, but it does not replace disinfection."
      ]
     },
     "stage-5": {
      "title": [
       "Nước máy mùi clo",
       "Tap water smelling of chlorine"
      ],
      "text": [
       "Clo được cho vào nước máy để diệt vi trùng. Than hoạt tính làm giảm mùi clo.",
       "Chlorine is added to tap water to kill germs. Activated carbon reduces its smell."
      ]
     },
     "stage-6": {
      "title": [
       "Ao sau mưa",
       "Pond after rain"
      ],
      "text": [
       "Sau mưa lớn, ao hồ nhận nhiều đất và chất bẩn từ xung quanh.",
       "After heavy rain, ponds and lakes collect soil and dirt from all around."
      ]
     },
     "stage-7": {
      "title": [
       "Giếng nhiễm mặn",
       "Salty well"
      ],
      "text": [
       "Đun sôi không làm nước hết mặn. Nước bốc hơi đi, muối còn lại đậm hơn.",
       "Boiling does not remove salt. Water steams away and the salt left behind gets stronger."
      ]
     },
     "stage-8": {
      "title": [
       "Nước lũ",
       "Flood water"
      ],
      "text": [
       "Đun sôi bùng ít nhất 1 phút diệt được vi khuẩn, virus và ký sinh trùng.",
       "A rolling boil for at least 1 minute kills bacteria, viruses and parasites."
      ]
     },
     "stage-9": {
      "title": [
       "Giếng nhiễm asen",
       "Well with arsenic"
      ],
      "text": [
       "Đun sôi không loại được asen. Giếng cần được xét nghiệm.",
       "Boiling does not remove arsenic. Wells need to be tested."
      ]
     },
     "stage-10": {
      "title": [
       "Nước cửa biển",
       "River mouth water"
      ],
      "text": [
       "Muốn uống nước lợ hay nước biển phải tách muối, chẳng hạn bằng màng RO hoặc chưng cất.",
       "To drink brackish or sea water the salt must be taken out, for example with an RO membrane or by distilling."
      ]
     },
     "stage-11": {
      "title": [
       "Giếng sau bão",
       "Well after a storm"
      ],
      "text": [
       "Giếng bị ngập sau bão cần được làm vệ sinh, khử trùng và kiểm tra trước khi dùng lại.",
       "A well flooded by a storm should be cleaned, disinfected and tested before use."
      ]
     },
     "stage-12": {
      "title": [
       "Nguồn khó nhất",
       "The hardest source"
      ],
      "text": [
       "Đựng nước đã xử lý trong bình sạch có nắp, và không thò tay hay cốc bẩn vào bình.",
       "Keep treated water in a clean covered container, and keep hands and dirty cups out of it."
      ]
     }
    };
    var api = { tips: tips, found: found };
    if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.GameNotes = api;
})(typeof window !== 'undefined' ? window : globalThis);
