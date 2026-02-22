import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Copy, Send } from "lucide-react";

export default function JoinUs() {
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    position: "",
    jerseySize: "",
    membershipType: "",
    agreeRules: false,
    dataConsent: false,
  });

  // Helper functions for text generation and copying
  const getPositionText = (position: string) => {
    const positionMap: { [key: string]: string } = {
      guard: "포인트 가드",
      shooting: "슈팅 가드",
      forward: "스몰 포워드",
      power: "파워 포워드",
      center: "센터"
    };
    return positionMap[position] || position;
  };

  const getSizeText = (size: string) => {
    const sizeMap: { [key: string]: string } = {
      s: "소형 (S)",
      m: "중형 (M)",
      l: "대형 (L)",
      xl: "특대 (XL)",
      xxl: "특특대 (XXL)"
    };
    return sizeMap[size] || size;
  };

  const getMembershipText = (type: string) => {
    const membershipMap: { [key: string]: string } = {
      regular: "정규 회원",
      dormant: "휴면 회원",
      firefighter: "학교 재학생 혹은 합격자"
    };
    return membershipMap[type] || type;
  };

  const generateMessage = () => {
    if (!formData.name || !formData.contact || !formData.position || !formData.jerseySize || !formData.membershipType) {
      return "모든 필드를 입력해주세요.";
    }
    
    return `안녕하세요 이름 ${formData.name}, 연락처 ${formData.contact}, 포지션 ${getPositionText(formData.position)}, 유니폼사이즈 ${getSizeText(formData.jerseySize)}, ${getMembershipText(formData.membershipType)}으로 인천소방농구에 가입 문의입니다.`;
  };

  const copyToClipboard = async () => {
    const message = generateMessage();
    try {
      await navigator.clipboard.writeText(message);
      toast({
        title: "복사 완료!",
        description: "메시지가 클립보드에 복사되었습니다.",
      });
    } catch (err) {
      toast({
        title: "복사 실패",
        description: "클립보드 복사 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreeRules || !formData.dataConsent) {
      toast({
        title: "동의사항 확인",
        description: "모든 동의사항에 체크해주세요.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.name || !formData.contact || !formData.position || !formData.jerseySize || !formData.membershipType) {
      toast({
        title: "입력사항 확인",
        description: "모든 필드를 입력해주세요.",
        variant: "destructive",
      });
      return;
    }

    // Redirect to KakaoTalk open chat
    window.open("https://open.kakao.com/o/s5gBNvNh", "_blank");
  };

  return null;
}
